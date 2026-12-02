import { useEffect, useState } from "react";
import Layer from "../../../components/common/layer";
import { Button, Container,  Text, Table, Image } from '@mantine/core';
import { ChevronLeft, ChevronRight } from 'tabler-icons-react';
import { getSubscribers } from "../../../services/admin";
import { useRouter } from 'next/router';

function Subscriber() {
	const router = useRouter();
	const [subscribers, setSubscribers] = useState([]);
	const [skip, setSkip] = useState(0);
	const limit = 20;
	const [nextBatchAvail, setNextBatchAvail] = useState(false);

	const load = async(from) => {
		const data = await getSubscribers(from, limit);
		setSubscribers(data.items || []);
		setNextBatchAvail(!!data.nextBatchAvailable);
	};

	useEffect(() => {
		load(0);
	}, []);

	const increment = async() => {
		setSkip(skip + limit);
		await load(skip + limit);
	};

	const decrement = async() => {
		setSkip(skip - limit);
		await load(skip - limit);
	};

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
							<Button disabled={skip === 0} variant="outline" onClick={decrement} leftIcon={<ChevronLeft size={14} />}>
								Previous
							</Button>
						</div>
						<div>
							<Button disabled={!nextBatchAvail} variant="outline" onClick={increment} rightIcon={<ChevronRight size={14} />}>
								Next
							</Button>
						</div>
					</div>
					<br></br>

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
