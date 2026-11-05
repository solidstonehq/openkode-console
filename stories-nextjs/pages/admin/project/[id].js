import { ActionIcon, Badge, Button, Group, Grid, Card } from '@mantine/core';
import { useState, useEffect, useRef } from 'react';
import { Box, Select, TextInput, Textarea, MultiSelect } from '@mantine/core';
import { ChevronLeft, CirclePlus, X } from 'tabler-icons-react';
import { deleteProject, getProject, getStatus, modifyProject, saveProject, getAllLicenseNames } from "../../../services/admin";
import { useRouter } from 'next/router';
import Layer from "../../../components/common/layer";
import DeleteButton from "../../../components/common/DeleteButton";
import ImageLoader from "../../../components/common/imageLoader";
import CreateStory from "../post/create-story";
import Notify from "../../../components/notification/notify";
import { cleanSlug, slugify } from "../../../services/utils";
import { TagsInput } from "react-tag-input-component";

function CreateProject() {
	const [project, setProject] = useState({
		slug: '',
		title: '', 
		description: '', 
		latestVersion: '',
		status: '',
		content: '',
		imageUrl: '',
		repoUrl: '',
		homepage: '',
		primaryLanguage: '',
        resourceLinks: [],
        tags: [],
        license: [],
        techStack: [],
        baseScore: 0
	});

	const [records, setRecords] = useState({
		status: [],
		licenses:[]
	});

	const [projectId, setPojectId] = useState('');
	const [isFormValid, setIsFormValid] = useState(false);
	// Existing projects keep their slug; new ones follow the title until the slug is edited by hand.
	const [slugEdited, setSlugEdited] = useState(false);
	const router = useRouter();
	
	useEffect(() => {
		(async() => {
			if (router.isReady) {
			
			let project;
			const { id } = router.query;

			if(id !== 'create') {
				project = await getProject(id);
			}

			const status = await getStatus();
			const licenses = await getAllLicenseNames();
						
			const payload = {
				...project,
				slug: project ? project.slug : '',
				title: project ? project.title : '', 
				description: project ? project.description : '',
				content: project ? project.content : '', 
				homepage: project ? project.homepage : '',
				repoUrl: project ? project.repoUrl : '',
				primaryLanguage: project ? project.primaryLanguage : '',
				status: project ? project.status : '',
				latestVersion: project ? project.latestVersion : '',
                baseScore: project ? project.baseScore : '',
                imageUrl: project ? project.imageUrl : '',
                tags: project && project.tags ? project.tags : [],
                resourceLinks: project && project.resourceLinks ? project.resourceLinks : [],
                techStack: project && project.techStack ? project.techStack : [],
                license: project && project.license ? project.license : []
			};

			const recordData = {
				...records,
				status,
				licenses
			} 

			setRecords(recordData);
			setPojectId(project ? project.id : '');
			setSlugEdited(!!project);
			setProject(payload);
			validate(payload);

		}
		})();

	},[router.isReady]);

	const validate = (project) => {
		const newErrors = {
			slugRequired: !project.slug.trim(),
			titleRequired: !project.title.trim(), 
			descriptionRequired: !project.description.trim(), 
			statusRequired: !project.status.trim(),
			contentRequired: !project.content.trim(),
			homepageRequired: !project.homepage.trim(),
			tags: project.tags.length === 0,
			license: project.license.length === 0,
			techStack: project.techStack.length === 0
		};

		console.log(newErrors);
		
		setIsFormValid(!Object.values(newErrors).filter((e) => !!e).length)
	};

	const updateValues = (changes) => {
		
		const newContact = {
			...project,
			...changes
		};
		
		setProject(newContact);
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

	const savePost = async() => {
		try{
			if(projectId) {
				await modifyProject(project, projectId);
			 } else {
				await saveProject(project);
				router.push('/admin/project');
			}
			Notify('You did great', 'Data was saved') 
		} catch (error) {
			Notify(error.response.data.message, null, 6000, 'red', false)
			return
		}
	}

	const remove = async() => {
		if(!projectId) return;
		await deleteProject(projectId);
		Notify('You did great', 'Project Deleted'); 
		router.push('/admin/project')
	}

	return (
		<Layer>
			<div className="d-flex justify-content-between p-10">
				<div className = "pointer" onClick={() => router.push('/admin/project')}>
					<ChevronLeft className="text-muted" size={18} /> <span className="text-muted">Project</span>
				</div>
				<div>
					<Button 
						size="xs"
						className="mr-10"
						onClick={() => {
							savePost();
						}}
						disabled={!isFormValid}
						>
							Save
					</Button>
					{projectId && 
						<Button
							size="xs"
							variant="outline"
							className="mr-10"
							onClick={() => router.push(`/admin/project/releases/${projectId}`)}
						>
							Releases
						</Button>
					}
					{projectId && 
						<DeleteButton onSuccess={() => remove()} onCancel={() => {}} header={'Article'} disabled={!isFormValid}/>
					}

				</div>
			</div>


			<Box p="md">
			<form>

				<Card shadow="sm" p="lg" className="mb-20">
					<Textarea className={"mb-20"} label="Title" 
								placeholder="Title" value={project.title} minRows={2} maxRows={4}
								onChange={(event) => updateTitle(event.currentTarget.value)} />

					<TextInput className={"mb-20"} label="Slug" 
								placeholder="slug-is-generated-from-the-title" value={project.slug} 
								onChange={(event) => updateSlug(event.currentTarget.value)}
								onBlur={() => updateValue('slug', slugify(project.slug))} />

					<Textarea label="Description" 
								placeholder="Description" 
								value={project.description} minRows={2} maxRows={4} 
								onChange={(event) => updateValue('description', event.currentTarget.value)}/>
				</Card>

				<Card shadow="sm" p="lg" className="mb-20">
					<Grid>
						<Grid.Col span={6} md={3}>
							<TextInput label="Version" placeholder="Version" value={project.latestVersion} 
								onChange={(event) => updateValue('latestVersion', event.currentTarget.value)} />
						</Grid.Col>

						<Grid.Col span={6} md={3}>
							<TextInput label="Primary Language" placeholder="Primary Language" value={project.primaryLanguage} 
								onChange={(event) => updateValue('primaryLanguage', event.currentTarget.value)} />
						</Grid.Col>

						<Grid.Col span={6} md={3}>
							<TextInput label="Base Score" placeholder="Base Score" value={project.baseScore} 
								onChange={(event) => updateValue('baseScore', event.currentTarget.value)} />
						</Grid.Col>

						<Grid.Col span={6} md={3}>
							<Select withinPortal
								label="Status"
								placeholder="Status"
								searchable
								nothingFound="No options"
								value={project.status}
								onChange={(event) => updateValue('status', event)}
								data={records.status}
							/>
						</Grid.Col>

						<Grid.Col span={12} md={6}>
							<TextInput label="Homepage" placeholder="Homepage" value={project.homepage} 
								onChange={(event) => updateValue('homepage', event.currentTarget.value)} />
						</Grid.Col>

						<Grid.Col span={12} md={6}>
							<TextInput label="Repo URL" placeholder="Repo URL" value={project.repoUrl} 
								onChange={(event) => updateValue('repoUrl', event.currentTarget.value)} />
						</Grid.Col>
					</Grid>
				</Card>

				<Card shadow="sm" p="lg" className="mb-20">
					<Grid>
						<Grid.Col span={12} md={6}>
							<MultiSelect withinPortal
								label="License"
								placeholder="License"
								searchable
								nothingFound="No options"
								value={project.license}
								onChange={(license) => updateValue('license', license)}
								data={records.licenses}
							/>
						</Grid.Col>

						<Grid.Col span={12} md={6}>
							<span className="tag-label">Tags</span>
							<TagsInput
								className="tag-input"
								value={project.tags}
								onChange={(tag) => {
									updateValue('tags', tag)
								}}
								name="Tags"
							/>
						</Grid.Col>

						<Grid.Col span={12} md={6}>
							<span className="tag-label">Tech Stack</span>
							<TagsInput
								className="tag-input"
								value={project.techStack}
								onChange={(techStack) => {
									updateValue('techStack', techStack)
								}}
								name="Tech Stack"
							/>
						</Grid.Col>

						<Grid.Col span={12} md={6}>
							<span className="tag-label">Resource Links</span>
							<TagsInput
								className="tag-input"
								value={project.resourceLinks}
								onChange={(resourceLinks) => {
									updateValue('resourceLinks', resourceLinks)
								}}
								name="Url"
							/>
						</Grid.Col>
					</Grid>
				</Card>

				<Card shadow="sm" p="lg" className="mb-20">
					<ImageLoader 
						type={"projects"}
						imageUrl={project.imageUrl} 
						updateCoverImage = {(url) => { updateValue('imageUrl', url) }} 
					/>
				</Card>

				<CreateStory  content = {project.content} postContent = {(val) => {
					updateValue('content', val)
				}}/>

			</form>
			</Box>


		</Layer>
	);

}

export default CreateProject;