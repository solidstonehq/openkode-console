import {  Box, Button, Card, Grid, TextInput } from '@mantine/core';
import { useState, useEffect } from 'react';
import Layer from "../../../components/common/layer";
import Notify from "../../../components/notification/notify";
import { ChevronLeft } from 'tabler-icons-react';
import CreateStory from "../post/create-story";
import { getNewsLetter, modifyNews, saveNews } from "../../../services/admin";
import { useRouter } from 'next/router';

function createNews() {
    
    const [news, setNews] = useState({
		slug: '',
        title: '',
        description: '',
        content: ''
    });
	const [newsId, setNewsId] = useState('');
	const [isFormValid, setIsFormValid] = useState(false);
    const router = useRouter();

    useEffect(() => {
		(async() => {
			if (router.isReady) {
			
			let news;
			const { id } = router.query;

			if(id !== 'create') {
				news = await getNewsLetter(id);
			}
			
			
			const payload = {
				...news,
				slug: news ? news.slug : '',
                title: news ? news.title : '',
                description: news ? news.description : '',
                content: news ? news.content : ''
			};
			
			setNewsId(news ? news.id : '');
			setNews(payload);
			validate(payload);

		}
		})();

	},[router.isReady]);

	const updateValue = (field, value) => {
		const newNews = {
			...news,
			[field]:  value
		};
	
		setNews(newNews);
		validate(newNews);
	}

	const savePageData = async() => {
		try{
			newsId ? await modifyNews(news, newsId) : await saveNews(news);
			Notify('You did great', 'Data was saved') 
		} catch (error) {
			Notify(error.response.data.message, null, 6000, 'red', false)
			return
		}
	}

	const validate = (news) => {
		const newErrors = {
			slugRequired: !news.slug.trim(),
            titleRequired: !news.title.trim(),
            descriptionRequired: !news.description.trim(),
            contentRequired: !news.content.trim()
        };
		
        setIsFormValid(!Object.values(newErrors).filter((e) => !!e).length)
	};

	return (
		<Layer>

			<div className="d-flex justify-content-between p-10">
				<div className = "pointer" onClick={() => router.push('/admin/news')}>
					<ChevronLeft className="text-muted" size={18} /> <span className="text-muted">News</span>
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

						<TextInput className={"mb-20"} label="Slug" placeholder="Slug" value={news.slug} onChange={(event) => updateValue('slug', event.currentTarget.value)} />
						
						<TextInput className={"mb-20"} label="Title" placeholder="Title" value={news.title} onChange={(event) => updateValue('title', event.currentTarget.value)} />

                        <TextInput className={"mb-20"} label="Description" placeholder="Description" value={news.description} onChange={(event) => updateValue('description', event.currentTarget.value)} />
						
						<CreateStory  content = {news.content} postContent = {(val) => {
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

export default createNews;