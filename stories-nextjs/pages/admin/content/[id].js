import { Button, Grid, Card } from '@mantine/core';
import { useState, useEffect } from 'react';
import { Box, TextInput } from '@mantine/core';
import { ChevronLeft } from 'tabler-icons-react';
import { deleteContent, getContent, modifyContent, saveContent } from "../../../services/admin";
import { useRouter } from 'next/router';
import Layer from "../../../components/common/layer";
import DeleteButton from "../../../components/common/DeleteButton";
import CreateStory from "../post/create-story";
import Notify from "../../../components/notification/notify";

function ContentDetail() {
	const [content, setContent] = useState({
		slug: '',
		title: '',
		url: '',
		content: ''
	});

	const [contentId, setContentId] = useState('');
	const [isFormValid, setIsFormValid] = useState(false);
	const router = useRouter();

	useEffect(() => {
		(async() => {
			if (router.isReady) {

			let existing;
			const { id } = router.query;

			try {
				if(id !== 'create') {
					existing = await getContent(id);
				}

				const text = (field) => existing && existing[field] ? existing[field] : '';

				const payload = {
					...existing,
					slug: text('slug'),
					title: text('title'),
					url: text('url'),
					content: text('content')
				};

				setContentId(existing ? existing.id : '');
				setContent(payload);
				validate(payload);
			} catch (error) {
				console.error('Failed to load content data:', error);
			}

		}
		})();

	},[router.isReady]);

	const validate = (content) => {
		const newErrors = {
			slugRequired: !content.slug.trim(),
			contentRequired: !content.content.trim(),
        };

		setIsFormValid(!Object.values(newErrors).filter((e) => !!e).length)
	};

	const updateValue = (field, value) => {
		const newContent = {
			...content,
			[field]:  value
		};

		setContent(newContent);
		validate(newContent);
	}

	const saveContentData = async() => {
		try{
			if(contentId) {
				await modifyContent(content, contentId);
			} else {
				await saveContent(content);
				router.push('/admin/content');
			}
			Notify('You did great', 'Data was saved')
		} catch (error) {
			Notify(error.response ? error.response.data.message : error.message, null, 6000, 'red', false)
			return
		}
	}

	const remove = async() => {
		if(!contentId) return;
		await deleteContent(contentId);
		Notify('You did great', 'Content Deleted')
		router.push('/admin/content')
	}

	return (
		<Layer>
			<div className="d-flex justify-content-between p-10">
				<div className = "pointer" onClick={() => router.push('/admin/content')}>
					<ChevronLeft className="text-muted" size={18} /> <span className="text-muted">Content</span>
				</div>
				<div>
					<Button
						size="xs"
						className="mr-10"
						onClick={saveContentData}
						disabled={!isFormValid}
						>
						Save Content
					</Button>
					{contentId &&
						<DeleteButton onSuccess={() => remove()} onCancel={() => {}} header={'Content'} />
					}
				</div>
			</div>


			<Grid grow>
			<Grid.Col span={3}>

			<Box>

			<Card shadow="sm" p="lg">
				<form>

				<TextInput className={"mb-20"} label="Slug" placeholder="Slug" value={content.slug} onChange={(event) => updateValue('slug', event.currentTarget.value)} />

				<TextInput className={"mb-20"} label="Title" placeholder="Title" value={content.title} onChange={(event) => updateValue('title', event.currentTarget.value)} />

				<TextInput className={"mb-20"} label="URL" placeholder="https://" value={content.url} onChange={(event) => updateValue('url', event.currentTarget.value)} />

				</form>
				</Card>

			</Box>
			</Grid.Col>

			<Grid.Col span={9}>
				<CreateStory  content = {content.content} postContent = {(val) => {
					updateValue('content', val)
				}}/>
			</Grid.Col>

			</Grid>


		</Layer>
	);

}

export default ContentDetail;
