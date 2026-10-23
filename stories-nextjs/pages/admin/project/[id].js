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
        socialLinks: [],
        dependencyFiles: [],
        baseScore: 0
	});

	const [records, setRecords] = useState({
		status: [],
		licenses:[]
	});

	const [projectId, setPojectId] = useState('');
	const [isFormValid, setIsFormValid] = useState(false);
	const router = useRouter();
	const tag = useRef(null);
	const resourceLinks = useRef(null);
	const license = useRef(null);
	const techStack = useRef(null);
	const socialLinks = useRef(null);
	const dependencyFiles = useRef(null);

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
                license: project && project.license ? project.license : [],
                socialLinks: project && project.socialLinks ? project.socialLinks : [],
                dependencyFiles: project && project.dependencyFiles ? project.dependencyFiles : []
			};

			const recordData = {
				...records,
				status,
				licenses
			} 

			setRecords(recordData);
			setPojectId(project ? project.id : '');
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

	const updateValue = (field, value) => {
		
		const newContact = {
			...project,
			[field]: value
		};
		
		setProject(newContact);
		validate(newContact);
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


			<Grid grow>

			<Grid.Col span={12}>
			<Box>
				
			<Card shadow="sm" p="lg">
				<form>

				<TextInput className={"mb-20"} label="Slug" 
							placeholder="Slug" value={project.slug} 
							onChange={(event) => updateValue('slug', event.currentTarget.value)} />
			
				<Textarea className={"mb-20"} label="Title" 
							placeholder="Title" value={project.title} 
							onChange={(event) => updateValue('title', event.currentTarget.value)} />
			
				<Textarea className={"mb-20"} label="Description" 
							placeholder="Description" 
							value={project.description} minRows={2} maxRows={4} 
							onChange={(event) => updateValue('description', event.currentTarget.value)}/>
				
				<Textarea className={"mb-20"} label="Version" 
							placeholder="Version" value={project.latestVersion} 
							onChange={(event) => updateValue('latestVersion', event.currentTarget.value)} />

				<Textarea className={"mb-20"} label="Homepage" 
							placeholder="Homepage" value={project.homepage} 
							onChange={(event) => updateValue('homepage', event.currentTarget.value)} />

				<Textarea className={"mb-20"} label="Repo URL" 
							placeholder="RepoURL" value={project.repoUrl} 
							onChange={(event) => updateValue('repoUrl', event.currentTarget.value)} />

				<Textarea className={"mb-20"} label="Primary Language" 
							placeholder="PrimaryLanguage" value={project.primaryLanguage} 
							onChange={(event) => updateValue('primaryLanguage', event.currentTarget.value)} />									

				<Textarea className={"mb-20"} label="baseScore" 
							placeholder="baseScore" value={project.baseScore} 
							onChange={(event) => updateValue('baseScore', event.currentTarget.value)} />
				
				<Select
					label="Status"
					className={"mb-20"}
					placeholder="Status"
					searchable
					nothingFound="No options"
					value={project.status}
					onChange={(event) => updateValue('status', event)}
					data={records.status}
				/>
				
				<ImageLoader 
				    type={"projects"}
					imageUrl={project.imageUrl} 
					updateCoverImage = {(url) => { updateValue('imageUrl', url) }} 
				/>

					<div className={"mb-20"}>
						<span className="tag-label">Tags</span>
						<TagsInput
							className="tag-input"
							value={project.tags}
							onChange={(tag) => {
								updateValue('tags', tag)
							}}
							name="Tags"
						/>
					</div>
						
					<MultiSelect
						label="License"
						className={"mb-20"}
						placeholder="License"
						searchable
						nothingFound="No options"
						value={project.license}
						onChange={(license) => updateValue('license', license)}
						data={records.licenses}
					/>

					<div className={"mb-20"}>
						<span className="tag-label">Tech Stack</span>
						<TagsInput
							className="tag-input"
							value={project.techStack}
							onChange={(techStack) => {
								updateValue('techStack', techStack)
							}}
							name="Tech Stack"
						/>
					</div>

					<div className={"mb-20"}>
						<span className="tag-label">Social Links</span>
						<TagsInput
							className="tag-input"
							value={project.socialLinks}
							onChange={(socialLinks) => {
								updateValue('socialLinks', socialLinks)
							}}
							name="Social Links"
						/>
					</div>

					<div className={"mb-20"}>
						<span className="tag-label">Resource Links</span>
						<TagsInput
							className="tag-input"
							value={project.resourceLinks}
							onChange={(resourceLinks) => {
								updateValue('resourceLinks', resourceLinks)
							}}
							name="Url"
						/>
					</div>

					<div className={"mb-20"}>
						<span className="tag-label">Dependency Files</span>
						<TagsInput
							className="tag-input"
							value={project.dependencyFiles}
							onChange={(dependencyFiles) => {
								updateValue('dependencyFiles', dependencyFiles)
							}}
							name="Dependency Files"
						/>
					</div>

				<CreateStory  content = {project.content} postContent = {(val) => {
					updateValue('content', val)
				}}/>
				</form>
				</Card>
				
			</Box>
			</Grid.Col>

			</Grid>


		</Layer>
	);

}

export default CreateProject;