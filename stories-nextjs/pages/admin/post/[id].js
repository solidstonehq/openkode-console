import { Button, Grid, Card } from '@mantine/core';
import { useState, useEffect, useRef } from 'react';
import { Box, Select, TextInput, Textarea } from '@mantine/core';
import { ChevronLeft } from 'tabler-icons-react';
import { getTemplates, deleteArticle, getArticle, getAuthorOptions, getCategories, getStatus, modifyArticle, saveArticle } from "../../../services/admin";
import { useRouter } from 'next/router';
import Layer from "../../../components/common/layer";
import DeleteButton from "../../../components/common/DeleteButton";
import ImageLoader from "../../../components/common/imageLoader";
import CreateStory from "./create-story";
import Notify from "../../../components/notification/notify";
import { getUserRole } from '../../../services/dataService';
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

	const updateValue = (field, value) => {
		const newContact = {
			...story,
			[field]:  value
		};
		
		setStory(newContact);
		validate(newContact);
	}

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


			<Grid grow>
			<Grid.Col span={3}>


			<Box>
				
			<Card shadow="sm" p="lg">
				<form>

				<TextInput className={"mb-20"} 
						   label="Slug" 
						   placeholder="Slug" 
						   value={story.slug} 
						   minRows={2}
						   onChange={(event) => updateValue('slug', event.currentTarget.value)} />

				<TextInput className={"mb-20"} 
						   label="Canonical URL" 
						   placeholder="https://" 
						   value={story.canonicalUrl} 
						   onChange={(event) => updateValue('canonicalUrl', event.currentTarget.value)} />
			
				<Textarea className={"mb-20"} 
						  label="Title" 
						  placeholder="Title" 
						  value={story.title} 
						  minRows={2} maxRows={4}
						  onChange={(event) => updateValue('title', event.currentTarget.value)} />
			
				<Textarea className={"mb-20"} 
						  label="Description" 
						  placeholder="Description" 
						  value={story.description} 
						  minRows={2} maxRows={4} 
						  onChange={(event) => updateValue('description', event.currentTarget.value)}/>
				
				<Select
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
			
				<Select
					label="Category"
					className={"mb-20"}
					placeholder="Category"
					searchable
					nothingFound="No options"
					value={story.category}
					onChange={(event) => updateValue('category', event)}
					data={records.categories}
				/>

				<Select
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

				<Select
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

				<Textarea className={"mb-20"} 
						  label="Notes" 
						  placeholder="Notes" 
						  value={story.notes} 
						  minRows={2} maxRows={4} 
						  onChange={(event) => updateValue('notes', event.currentTarget.value)}/>
			
				</form>
				</Card>
				
			</Box>
			</Grid.Col>

			<Grid.Col span={9}> 
				<CreateStory  content = {story.content} postContent = {(val) => {
					updateValue('content', val)
				}}/>
			</Grid.Col>

			</Grid>


		</Layer>
	);

}

export default Story;