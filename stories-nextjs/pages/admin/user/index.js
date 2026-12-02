import { useEffect, useState } from "react";
import Layer from "../../../components/common/layer";
import { Button, Container,  Text, Table, Image } from '@mantine/core';
import { ChevronLeft, ChevronRight } from 'tabler-icons-react';
import { getUsers } from "../../../services/admin";
import { useRouter } from 'next/router';

function User() {
	const router = useRouter();
	const [users, setUsers] = useState([]);
	const [skip, setSkip] = useState(0);
	const limit = 20;
	const [nextBatchAvail, setNextBatchAvail] = useState(false);

	const load = async(from) => {
		const data = await getUsers(from, limit);
		setUsers(data.items || []);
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

	const createUser = (user) => {
		router.push({
			pathname: `/admin/user/${user ? user.id : 'create'}`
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
								Users
							</Text>
						</div>
						<div>
							<Button 
								onClick = {() => createUser()}
								styles={(theme) => ({
									root: {
									backgroundColor: '#00acee',
									'&:hover': {
										backgroundColor: theme.fn.darken('#00acee', 0.05),
									},
								}
							})}>
								Add User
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
										<th>Role</th>
										<th></th>
									</tr>
								</thead>
								<tbody>
									{users.length === 0 &&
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

									{users && users.map((user) => (
										<tr key={user.emailId}>
										<td>{user.name}</td>
										<td>{user.emailId}</td>
										<td>{user.role}</td>
										<td>
										<a href="javascript:void(0);" onClick = {() => createUser(user)}>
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
export default User;
