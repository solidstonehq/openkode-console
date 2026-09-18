import {  Box, Button, Card, Grid, Textarea } from '@mantine/core';
import { useState, useEffect } from 'react';
import Layer from "../../../components/common/layer";
import Notify from "../../../components/notification/notify";
import { ChevronLeft } from 'tabler-icons-react';
import { getTweet, modifyTweet, saveTweet } from "../../../services/admin";
import { useRouter } from 'next/router';

function CreateTwitter() {
    
    const [twitter, setTwitter] = useState({
        content: ''
    });
	const [twitterId, setTwitterId] = useState('');
	const [isFormValid, setIsFormValid] = useState(false);
    const router = useRouter();

    useEffect(() => {
		(async() => {
			if (router.isReady) {
			
			let twitter;
			const { id } = router.query;

			if(id !== 'create') {
				twitter = await getTweet(id);
			}
			
			
			const payload = {
				...twitter,
                content: twitter ? twitter.content : ''
			};
			
			setTwitterId(twitter ? twitter.id : '');
			setTwitter(payload);
			validate(payload);

		}
		})();

	},[router.isReady]);

	const updateValue = (field, value) => {
		const newPage = {
			...twitter,
			[field]:  value
		};
	
		setTwitter(newPage);
		validate(newPage);
	}

	const saveTweetData = async() => {
		try{
			twitterId ? await modifyTweet(twitter, twitterId) : await saveTweet(twitter);
			Notify('You did great', 'Data was saved') 
		} catch (error) {
			Notify(error.response.data.message, null, 6000, 'red', false)
			return
		}
	}

	const validate = (twitter) => {
		const newErrors = {
            contentRequired: !twitter.content.trim()
        };
		
        setIsFormValid(!Object.values(newErrors).filter((e) => !!e).length)
	};

	return (
		<Layer>

			<div className="d-flex justify-content-between p-10">
				<div className = "pointer" onClick={() => router.push('/admin/twitter')}>
					<ChevronLeft className="text-muted" size={18} /> <span className="text-muted">Tweet</span>
				</div>
				<div>
					<Button 
						size="xs"
						className="mr-10"
						disabled={!isFormValid}
						onClick={saveTweetData}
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
						<Textarea className={"mb-20"} label="Tweet" placeholder="Tweet" minRows={4} maxRows={6} value={twitter.content} onChange={(event) => updateValue('content', event.currentTarget.value)} />
					</form>
					</Card>
				
			</Box>
			</Grid.Col>

            <Grid.Col span={2}></Grid.Col>

			</Grid>


		</Layer>
	);

}

export default CreateTwitter;