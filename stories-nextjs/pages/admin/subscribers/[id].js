import { Box, Button, Card, Grid, Switch, TextInput } from '@mantine/core';
import { useState, useEffect } from 'react';
import Layer from "../../../components/common/layer";
import Notify from "../../../components/notification/notify";
import { ChevronLeft } from 'tabler-icons-react';
import { getSubscriber, modifySubscriber, saveSubscriber } from "../../../services/admin";
import { useRouter } from 'next/router';

function createSubscriber() {
    
    const [subscriber, setSubscriber] = useState({
		name: '', 
		emailAddress: '',
		subscribed: true,
		unsubscribedAt: null
    });
	const [subscriberId, setSubscriberId] = useState('');
	const [isFormValid, setIsFormValid] = useState(false);
    const router = useRouter();

    useEffect(() => {
		(async() => {
			if (router.isReady) {
			
			let subscriber;
			const { id } = router.query;

			if(id !== 'create') {
				subscriber = await getSubscriber(id);
			}
			
			
			const payload = {
				...subscriber,
				name: subscriber ? subscriber.name : '', 
				emailAddress: subscriber ? subscriber.emailAddress : '', 
				subscribed: subscriber ? !!subscriber.subscribed : true,
				unsubscribedAt: subscriber && subscriber.unsubscribedAt ? subscriber.unsubscribedAt : null
			};
			
			setSubscriberId(subscriber ? subscriber.id : '');
			setSubscriber(payload);
			validate(payload);

		}
		})();

	},[router.isReady]);

	const updateValue = (field, value) => {
		const newSubscriber = {
			...subscriber,
			[field]: value
		};

		if (field === 'subscribed') {
			newSubscriber.unsubscribedAt = value ? null : new Date().toISOString();
		}
	
		setSubscriber(newSubscriber);
		validate(newSubscriber);
	}

	const saveSubscriberData = async() => {
		try{
			const data = {
				...subscriber
			};
			
			subscriberId ? await modifySubscriber(data, subscriberId) : await saveSubscriber(data);
			Notify('You did great', 'Data was saved') 
		} catch (error) {
			Notify(error.response.data.message, null, 6000, 'red', false)
			return
		}
	}

	const validate = (subscriber) => {
		const newErrors = {
			emailRequired: !subscriber.emailAddress.trim()
        };
		
        setIsFormValid(!Object.values(newErrors).filter((e) => !!e).length)
	};

	return (
		<Layer>

			<div className="d-flex justify-content-between p-10">
				<div className = "pointer" onClick={() => router.push('/admin/subscribers')}>
					<ChevronLeft className="text-muted" size={18} /> <span className="text-muted">Subscribers</span>
				</div>
				<div>
					<Button 
						size="xs"
						className="mr-10"
						disabled={!isFormValid}
						onClick={saveSubscriberData}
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

						<TextInput className={"mb-20"} label="Name" placeholder="Name" value={subscriber.name} onChange={(event) => updateValue('name', event.currentTarget.value)} />

						<TextInput className={"mb-20"} label="Email" placeholder="Email" value={subscriber.emailAddress} onChange={(event) => updateValue('emailAddress', event.currentTarget.value)} />

						<Switch className={"mb-20"} label="Subscribed" checked={subscriber.subscribed} onChange={(event) => updateValue('subscribed', event.currentTarget.checked)} />

						<TextInput
							className={"mb-20"}
							label="Unsubscribed At"
							placeholder="-"
							disabled
							value={subscriber.unsubscribedAt ? new Date(subscriber.unsubscribedAt).toLocaleString() : ''}
						/>
					</form>
					</Card>
				
			</Box>
			</Grid.Col>

            <Grid.Col span={2}></Grid.Col>

			</Grid>


		</Layer>
	);

}

export default createSubscriber;