import {  Box, Button, Card, Grid, Select, TextInput } from '@mantine/core';
import { useState, useEffect } from 'react';
import Layer from "../../../components/common/layer";
import ImageLoader from "../../../components/common/imageLoader";
import Notify from "../../../components/notification/notify";
import { ChevronLeft } from 'tabler-icons-react';
import { getAuthors, getRole , getUser, saveUser, modifyUser} from "../../../services/admin";
import { useRouter } from 'next/router';

function CreateUser() {
    
    const [user, setUser] = useState({
        name: '',
        password: '',
		emailId: '',
		role: '',
		authorId: null,
        profileImage: ''
    });

    const [records, setRecords] = useState({
		authors: [],
		roles: [],
	});
	const [userId, setUserId] = useState('');
	const [isFormValid, setIsFormValid] = useState(false);
    const router = useRouter();

    useEffect(() => {
		(async() => {
			if (router.isReady) {
			
			let user;
			const { id } = router.query;

			if(id !== 'create') {
				user = await getUser(id);
            }
            
            const authors = await getAuthors(0, 100, true);
            const roles = await getRole();
            
            const recordData = {
				...records,
				roles,
				authors
			} 

			setRecords(recordData);
			
			
			const payload = {
				...user,
                name: user ? user.name : '', 
                password: user ? user.password : '', 
                emailId: user ? user.emailId : '', 
                authorId: user ? user.authorId : '', 
				role: user ? user.role : '',
				profileImage: user ? user.profileImage : ''
			};
			
			setUserId(user ? user.id : '');
			setUser(payload);
			validate(payload);

		}
		})();

	},[router.isReady]);

	const updateValue = (field, value) => {
		const newContact = {
			...user,
			[field]:  value
		};
	
		setUser(newContact);
		validate(newContact);
	}

	const saveUserData = async() => {
		try{
			const data = {
				...user
			};
			
			userId ? await modifyUser(data, userId) : await saveUser(data);
			Notify('You did great', 'Data was saved')
		} catch (error) {
			Notify(error.response.data.message, null, 6000, 'red', false)
			return
		}
	}

	const validate = (user) => {
		const newErrors = {
            namerequired: !user.name.trim(),
            passwordrequired: !user.id && !user.password.trim(),
			roleRequired: !user.role.trim(), 
			emailIdRequired: !user.emailId.trim()
	    };
		
        setIsFormValid(!Object.values(newErrors).filter((e) => !!e).length)
	};


	return (
		<Layer>

			<div className="d-flex justify-content-between p-10">
				<div className = "pointer" onClick={() => router.push('/admin/user')}>
					<ChevronLeft className="text-muted" size={18} /> <span className="text-muted">Users</span>
				</div>
				<div>
					<Button 
						size="xs"
						className="mr-10"
						disabled={!isFormValid}
						onClick={saveUserData}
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

						<TextInput className={"mb-20"} label="Username" placeholder="Username" value={user.name} onChange={(event) => updateValue('name', event.currentTarget.value)} />

                        <TextInput className={"mb-20"} label="Password" placeholder="Password" value={user.password} onChange={(event) => updateValue('password', event.currentTarget.value)} />

						<TextInput className={"mb-20"} label="Email" placeholder="Email" value={user.emailId} onChange={(event) => updateValue('emailId', event.currentTarget.value)} />
				
						<ImageLoader 
						        type={"profile"}
								imageUrl={user.profileImage} 
								updateCoverImage = {(url) => {updateValue('profileImage', url)}} 
						/>

						<Select
                            label="Role"
                            className={"mb-20"}
                            placeholder="Role"
                            searchable
                            nothingFound="No options"
                            value={user.role}
                            onChange={(event) => updateValue('role', event)}
                            data={records.roles}
                        />

                        <Select
                            label="Author"
                            className={"mb-20"}
                            placeholder="Author"
                            searchable
                            disabled={user.role !== 'ROLE_AUTHOR'}
                            nothingFound="No options"
                            value={user.authorId}
                            onChange={(event) => updateValue('authorId', event)}
                            data={records.authors}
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

export default CreateUser;