import {  Box, Button, Card, Grid, TextInput } from '@mantine/core';
import { useState, useEffect } from 'react';
import Layer from "../../../components/common/layer";
import Notify from "../../../components/notification/notify";
import { ChevronLeft } from 'tabler-icons-react';
import CreateStory from "../post/create-story";
import { getPage, modifyPage, savePage } from "../../../services/admin";
import { useRouter } from 'next/router';

function CreatePage() {
    
    const [page, setPage] = useState({
		slug: '',
        title: '',
        content: ''
    });
	const [pageId, setPageId] = useState('');
	const [isFormValid, setIsFormValid] = useState(false);
    const router = useRouter();

    useEffect(() => {
		(async() => {
			if (router.isReady) {
			
			let page;
			const { id } = router.query;

			if(id !== 'create') {
				page = await getPage(id);
			}
			
			
			const payload = {
				...page,
				slug: page ? page.slug : '',
                title: page ? page.title : '',
                content: page ? page.content : ''
			};
			
			setPageId(page ? page.id : '');
			setPage(payload);
			validate(payload);

		}
		})();

	},[router.isReady]);

	const updateValue = (field, value) => {
		const newPage = {
			...page,
			[field]:  value
		};
	
		setPage(newPage);
		validate(newPage);
	}

	const savePageData = async() => {
		try{
			pageId ? await modifyPage(page, pageId) : await savePage(page);
			Notify('You did great', 'Data was saved') 
		} catch (error) {
			Notify(error.response.data.message, null, 6000, 'red', false)
			return
		}
	}

	const validate = (page) => {
		const newErrors = {
			slugRequired: !page.slug.trim(),
            titleRequired: !page.title.trim(),
            contentRequired: !page.content.trim()
        };
		
        setIsFormValid(!Object.values(newErrors).filter((e) => !!e).length)
	};

	return (
		<Layer>

			<div className="d-flex justify-content-between p-10">
				<div className = "pointer" onClick={() => router.push('/admin/page')}>
					<ChevronLeft className="text-muted" size={18} /> <span className="text-muted">Page</span>
				</div>
				<div>
					<Button 
						size="xs"
						className="mr-10"
						disabled={!isFormValid}
						onClick={savePageData}
						>
							Save
					</Button>
					
				</div>
			</div>


			<Grid grow>
			<Grid.Col span={2}></Grid.Col>

            <Grid.Col span={8}>
			<Box>
				
				<Card shadow="sm" p="lg">
					<form>

						<TextInput className={"mb-20"} label="Slug" placeholder="Slug" value={page.slug} onChange={(event) => updateValue('slug', event.currentTarget.value)} />
						
						<TextInput className={"mb-20"} label="Title" placeholder="Title" value={page.title} onChange={(event) => updateValue('title', event.currentTarget.value)} />
						
						<CreateStory  content = {page.content} postContent = {(val) => {
					        updateValue('content', val)
				        }}/>

						
					</form>
					</Card>
				
			</Box>
			</Grid.Col>

            <Grid.Col span={2}></Grid.Col>

			</Grid>


		</Layer>
	);

}

export default CreatePage;