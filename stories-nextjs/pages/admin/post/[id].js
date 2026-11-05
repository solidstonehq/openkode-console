import { Accordion, Badge, Button, Card, Drawer } from '@mantine/core';
import { useState, useEffect, useRef } from 'react';
import { Box, Select, TextInput, Textarea } from '@mantine/core';
import { ChevronLeft, Settings } from 'tabler-icons-react';
import { getTemplates, deleteArticle, getArticle, getAuthorOptions, getCategories, getStatus, modifyArticle, saveArticle } from "../../../services/admin";
import { useRouter } from 'next/router';
import Layer from "../../../components/common/layer";
import DeleteButton from "../../../components/common/DeleteButton";
import ImageLoader from "../../../components/common/imageLoader";
import CreateStory from "./create-story";
import Notify from "../../../components/notification/notify";
import { getUserRole } from '../../../services/dataService';
import { cleanSlug, slugify } from "../../../services/utils";
import { TagsInput } from "react-tag-input-component";

function Story() {
	const [userRole, setUserRole] = useState();
	const [story, setStory] = useState({
		slug: '',
		canonicalUrl: '',
		title: '', 
		description: '', 
		authorId: '',
		category: '',
		status: '',
		content: '',
		imageUrl: '',
		notes: '',
		template: '',
		publishOn:'',
		tags: []
	});

	const [records, setRecords] = useState({
		templates: [],
		authors: [],
		categories: [],
		status: [],
	});

	const [articleId, setArticleId] = useState('');
	const [isFormValid, setIsFormValid] = useState(false);
	const [isOpen, setIsOpen] = useState(false);
	const [detailsOpen, setDetailsOpen] = useState(false);
	// Existing articles keep their slug; new ones follow the title until the slug is edited by hand.
	const [slugEdited, setSlugEdited] = useState(false);
	const router = useRouter();
	const tag = useRef(null);

	useEffect(() => {
		(async() => {
			if (router.isReady) {

			let article;
			const { id } = router.query;
			setUserRole(getUserRole());

			try {
				if(id !== 'create') {
					article = await getArticle(id);
				}

				const templates = getTemplates();
				const authors = await getAuthorOptions();
				const categories = await getCategories();
				const status = await getStatus();

				const payload = {
					...story,
					slug: article ? article.slug : '',
					canonicalUrl: article && article.canonicalUrl ? article.canonicalUrl : '',
					title: article ? article.title : '',
					description: article ? article.description : '',
					content: article ? article.content : '',
					status: article ? article.status : userRole === 'AUTHOR' ? status[0] : '',
					authorId: article ? String(article.authorId) : '',
					category: article ? article.category : '',
					imageUrl: article ? article.imageUrl : '',
					template: article ? article.template : '',
					notes: article ? article.notes : '',
					publishOn: article ? article.publishOn : '',
					tags: article && article.tags ? article.tags : []
				};

				const recordData = {
					...records,
					status,
					authors,
					categories,
					templates
				}

				setRecords(recordData);
				setArticleId(article ? article.id : '');
				setSlugEdited(!!article);
				setStory(payload);
				validate(payload);
			} catch (error) {
				console.error('Failed to load post data:', error);
			}

		}
		})();

	},[router.isReady]);

	useEffect(() => {
		if(userRole  === 'AUTHOR'){

			async function fetchMyAPI() {
				const payload = {
					...story,
					status: 'draft'					
				};
				
				setStory(payload);
			  }
		  
			  fetchMyAPI()
			
		}
	}, [userRole]);

	const validate = (article) => {
		const newErrors = {
			slugRequired: !article.slug.trim(),
			titleRequired: !article.title.trim(), 
			descriptionRequired: !article.description.trim(),
			categoryRequired: !article.category.trim(),
			contentRequired: !article.content.trim(),
			...(userRole  !== 'AUTHOR' && { authorRequired: !article.authorId.trim() }),
			...(userRole  !== 'AUTHOR'&& { statusRequired: !article.status.trim() }),
        };
		
		setIsFormValid(!Object.values(newErrors).filter((e) => !!e).length)
	};

	const updateValues = (changes) => {
		const newContact = {
			...story,
			...changes
		};
		
		setStory(newContact);
		validate(newContact);
	}

	const updateValue = (field, value) => updateValues({ [field]: value });

	const updateTitle = (title) => {
		updateValues(slugEdited ? { title } : { title, slug: slugify(title) });
	}

	const updateSlug = (value) => {
		const slug = cleanSlug(value);
		setSlugEdited(slug !== '');
		updateValue('slug', slug);
	}

	const detailsMissing = !story.category || (userRole !== 'AUTHOR' && (!story.authorId || !story.status));

	const savePost = async(review) => {
		try{
			if(review){
				story.status = review

				const payload = {
					...story,
					status: 'review'			
				};
				
				
				setStory(payload);
			}
			
			if(articleId) {
				await modifyArticle(story, articleId);
			} else {
				await saveArticle(story);
				router.push('/admin/post');
			}
			Notify('You did great', 'Data was saved') 
		} catch (error) {
			Notify(error.response.data.message, null, 6000, 'red', false)
			return
		}
	}

	const deletePost = async() => {
		if(!articleId) return;
		await deleteArticle(articleId);
		Notify('You did great', 'Story Deleted') 
		router.push('/admin/post')
	}

	return (
		<Layer>
			<div className="d-flex justify-content-between p-10">
				<div className = "pointer" onClick={() => router.push('/admin/post')}>
					<ChevronLeft className="text-muted" size={18} /> <span className="text-muted">Posts</span>
				</div>
				<div>
					<Button
						size="xs"
						variant="outline"
						className="mr-10"
						leftIcon={<Settings size={14} />}
						rightIcon={detailsMissing ? <Badge color="red" size="xs" variant="filled">!</Badge> : null}
						onClick={() => setDetailsOpen(true)}
						>
						Details
					</Button>
				{userRole === 'AUTHOR' &&
					<Button 
						size="xs"
						className="mr-10"
						onClick={() => {
							savePost('review');
						}}
						disabled={!isFormValid}
						>
							Review
					</Button>
				}
					<Button 
						size="xs"
						className="mr-10"
						onClick={() => {
							savePost();
						}}
						disabled={!isFormValid}
						>
						Save Post
					</Button>
					{articleId && 
						<DeleteButton onSuccess={() => deletePost()} onCancel={() => {}} header={'Article'} disabled={!isFormValid}/>
					}
				</div>
			</div>


			<Box p="md">

				<Card shadow="sm" p="lg" className="mb-20">
					<form>
						<Textarea className={"mb-20"} 
								  label="Title" 
								  placeholder="Title" 
								  value={story.title} 
								  minRows={2} maxRows={4}
								  onChange={(event) => updateTitle(event.currentTarget.value)} />

						<TextInput className={"mb-20"} 
								   label="Slug" 
								   placeholder="slug-is-generated-from-the-title" 
								   value={story.slug} 
								   onChange={(event) => updateSlug(event.currentTarget.value)}
								   onBlur={() => updateValue('slug', slugify(story.slug))} />

						<Textarea className={"mb-20"} 
								  label="Description" 
								  placeholder="Description" 
								  value={story.description} 
								  minRows={2} maxRows={4} 
								  onChange={(event) => updateValue('description', event.currentTarget.value)}/>

						<ImageLoader 
							type={"posts"}
							imageUrl={story.imageUrl} 
							updateCoverImage = {(url) => { updateValue('imageUrl', url) }} 
						/>

						<span className="tag-label">Tags</span>
						<TagsInput
							className="tag-input"
							value={story.tags}
							onChange={(tag) => {
								updateValue('tags', tag)
							}}
							name="Tags"
						/>
					</form>
				</Card>

				<CreateStory  content = {story.content} postContent = {(val) => {
					updateValue('content', val)
				}}/>

			</Box>

			<Drawer
				opened={detailsOpen}
				onClose={() => setDetailsOpen(false)}
				title="Article details"
				position="right"
				padding="md"
				size="lg"
			>
				<Accordion multiple defaultValue={['publishing', 'seo']}>

					<Accordion.Item value="publishing">
						<Accordion.Control>Publishing</Accordion.Control>
						<Accordion.Panel>
							<Select withinPortal
								label="Author"
								className={"mb-20"}
								placeholder="Author"
								disabled={userRole === 'AUTHOR'}
								searchable
								nothingFound="No options"
								value={story.authorId}
								onChange={(event) => updateValue('authorId', event)}
								data={records.authors}
							/>

							<Select withinPortal
								label="Category"
								className={"mb-20"}
								placeholder="Category"
								searchable
								nothingFound="No options"
								value={story.category}
								onChange={(event) => updateValue('category', event)}
								data={records.categories}
							/>

							<Select withinPortal
								label="Template"
								className={"mb-20"}
								placeholder="Template"
								disabled={userRole === 'AUTHOR'}
								searchable
								nothingFound="No options"
								value={story.template}
								onChange={(event) => updateValue('template', event)}
								data={records.templates}
							/>

							<Select withinPortal
								label="Status"
								className={"mb-20"}
								placeholder="Status"
								disabled={userRole === 'AUTHOR'}
								searchable
								nothingFound="No options"
								value={story.status}
								onChange={(event) => updateValue('status', event)}
								data={records.status}
							/>
						</Accordion.Panel>
					</Accordion.Item>

					<Accordion.Item value="seo">
						<Accordion.Control>SEO</Accordion.Control>
						<Accordion.Panel>
							<TextInput className={"mb-20"} 
									   label="Canonical URL" 
									   placeholder="https://" 
									   value={story.canonicalUrl} 
									   onChange={(event) => updateValue('canonicalUrl', event.currentTarget.value)} />
						</Accordion.Panel>
					</Accordion.Item>

					<Accordion.Item value="internal">
						<Accordion.Control>Internal notes</Accordion.Control>
						<Accordion.Panel>
							<Textarea 
									  label="Notes" 
									  placeholder="Notes" 
									  value={story.notes} 
									  minRows={2} maxRows={4} 
									  onChange={(event) => updateValue('notes', event.currentTarget.value)}/>
						</Accordion.Panel>
					</Accordion.Item>

				</Accordion>
			</Drawer>


		</Layer>
	);

}

export default Story;