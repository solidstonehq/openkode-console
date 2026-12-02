import { useEffect, useState } from "react";
import Layer from "../../../components/common/layer";
import { Badge, Button, Container, Group, Text, Table, Image } from '@mantine/core';
import { ChevronLeft, ChevronRight } from 'tabler-icons-react';
import { getContacts } from "../../../services/admin";
import { useRouter } from 'next/router';
import ContactFilter from './contact-filter';
import Notify from "../../../components/notification/notify";

function Contact() {
	const router = useRouter();
	const [contact, setContact] = useState([]);
	const [skip, setSkip] = useState(0);
	const limit = 20;
	const [nextBatchAvail, setNextBatchAvail] = useState(false);
	const [filter, setFilter] = useState({});

	const load = async(from, filter) => {
		try {
			const contacts = await getContacts(from, limit, filter);
			setContact(contacts.items || []);
			setNextBatchAvail(!!contacts.nextBatchAvailable);
		} catch (error) {
			Notify(error.response ? error.response.data.message : error.message, null, 6000, 'red', false);
		}
	};

	useEffect(() => {
		(async() => {
			await load(0, {});
		})();
	}, []);

	const increment = async() => {
		setSkip(skip + limit);
		await load(skip + limit, filter);
	};

	const decrement = async() => {
		setSkip(skip - limit);
		await load(skip - limit, filter);
	};

	const onFilter = async(filter) => {
		setSkip(0);
		setFilter(filter);
		await load(0, filter);
	};

	const onClearFilter = async() => {
		setSkip(0);
		setFilter({});
		await load(0, {});
	};

	const createContact = (contact) => {
		router.push({
			pathname: `/admin/contact/${contact ? contact.id : 'create'}`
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
								Contact
							</Text>
						</div>
						<div>
							<ContactFilter onFilter={onFilter} onClearFilter={onClearFilter}/>

							<Button 
								onClick = {() => createContact()}
								styles={(theme) => ({
									root: {
									backgroundColor: '#00acee',
									'&:hover': {
										backgroundColor: theme.fn.darken('#00acee', 0.05),
									},
								}
							})}>
								Add Contact
							</Button>
						</div>
					</div>

					<div className="sidebar-widget widget-latest-posts mb-50 wow fadeInUp animated">
						<div className="post-block-list post-module-2">
						<Table>
								<thead>
									<tr>
										<th>Name</th>
										<th>Email</th>
										<th>Company</th>
										<th>City</th>
										<th>Tags</th>
										<th></th>
									</tr>
								</thead>
								<tbody>
								{contact.length === 0 &&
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
								{contact && contact.map((item) => (
									<tr key={item.id}>
									<td>{item.name}</td>
									<td>{item.emailAddress}</td>
									<td>{item.company}</td>
									<td>{item.city}</td>
									<td>
										<Group spacing={4}>
											{(item.tags || []).map((tag) => <Badge key={tag} size="sm">{tag}</Badge>)}
										</Group>
									</td>
									<td>
									<a href="javascript:void(0);" onClick = {() => createContact(item)}>
											<Image src="/assets/imgs/icons/edit.png" width={32} height={32}/>
									</a>	
									</td>	
									</tr>	
								))}
							  </tbody>	
							</Table>
						</div>
					</div>
				</Container>
    		</Layer>
    	</>
    );
}
export default Contact;
