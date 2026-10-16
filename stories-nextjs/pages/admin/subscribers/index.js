import { useEffect, useState } from "react";
import Layer from "../../../components/common/layer";
import { Button, Container,  Text, Table, Image } from '@mantine/core';
import { getSubscribers } from "../../../services/admin";
import { useRouter } from 'next/router';

function Subscriber() {
	const router = useRouter();
	const [subscribers, setSubscribers] = useState([]);

	useEffect(() => {
		(async() => {
			const subscribers = await getSubscribers();
			setSubscribers(subscribers);
		})();
	}, []);

	const createSubscriber = (subscriber) => {
		router.push({
			pathname: `/admin/subscribers/${subscriber ? subscriber.id : 'create'}`
		})
	};

    return (
        <>
        	<Layer>
				<Container
					style={{ margin: 30, marginLeft: 250 }}
					sx={(theme) => ({
						backgroundColor: theme.colors.gray[0]
				})}>

					<div className="d-flex justify-content-between">
						<div className = "d-flex align-items-center">
							<Text
								className="p-10"
								component="span"
								align="center"
								variant="gradient"
								gradient={{ from: 'indigo', to: 'cyan', deg: 45 }}
								size="xl"
								weight={700}
								style={{ fontFamily: 'Greycliff CF, sans-serif' }}
							>
								Subscribers
							</Text>
						</div>
						<div>
							<Button 
								onClick = {() => createSubscriber()}
								styles={(theme) => ({
									root: {
									backgroundColor: '#00acee',
									'&:hover': {
										backgroundColor: theme.fn.darken('#00acee', 0.05),
									},
								}
							})}>
								Add Subscriber
							</Button>
						</div>
					</div>
							
					<div className="sidebar-widget widget-latest-posts mb-50 wow fadeInUp animated">
						<div className="post-block-list post-module-2">
							<ul className="list-post">
								<Table>
									<thead>
										<tr>
											<th>Email</th>
											<th>Name</th>
											<th></th>
										</tr>
									</thead>
									<tbody>
										{subscribers.length === 0 &&
											<Text
											className="p-10"
											component="span"
											align="center"
											variant="gradient"
											gradient={{ from: '#adb5bd', to: '#868e96', deg: 45 }}
											size="xl"
											weight={700}
											style={{ fontFamily: 'Greycliff CF, sans-serif' }}
										>
											No data to display
										</Text>
                                		}
										{subscribers && subscribers.map((subscriber) => (
											<tr key={subscriber.emailAddress}>
												<td>{subscriber.emailAddress}</td>
												<td>{subscriber.name}</td>
												<td>
												  <a href="javascript:void(0);" onClick = {() => createSubscriber(subscriber)}>
												  		<Image src="/assets/imgs/icons/edit.png" width={32} height={32}/>
												   </a>	
												</td>	
											</tr>
										))}
									</tbody>
								</Table>
							</ul>
						</div>
					</div>
				</Container>
    		</Layer>
    	</>
    );
}
export default Subscriber;
