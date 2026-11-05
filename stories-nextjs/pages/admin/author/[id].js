import {  ActionIcon, Badge, Box, Button, Card, Grid, Group, TextInput, Textarea, Select } from '@mantine/core';
import { useState, useEffect, useRef  } from 'react';
import Layer from "../../../components/common/layer";
import ImageLoader from "../../../components/common/imageLoader";
import Notify from "../../../components/notification/notify";
import { ChevronLeft, CirclePlus, X } from 'tabler-icons-react';
import { getAuthor, modifyAuthor, saveAuthor, getUserOptions } from "../../../services/admin";
import { useRouter } from 'next/router';

function CreateAuthor() {
    
    const [author, setAuthor] = useState({
		slug: '',
		name: '', 
		description: '', 
		emailAddress: '',
		mobile: '',
		imageUrl: '',
		socialLinks: [],
		userId: ''
    });
	const [authorId, setAuthorId] = useState('');
	const [isFormValid, setIsFormValid] = useState(false);
	const links = useRef(null);
    const router = useRouter();

	const [records, setRecords] = useState({
		users: []
	});

    useEffect(() => {
		(async() => {
			if (router.isReady) {
			
			let author;
			const { id } = router.query;

			if(id !== 'create') {
				author = await getAuthor(id);
			}

			const users = await getUserOptions('AUTHOR');
						
			const payload = {
				...author,
				slug: author ? author.slug : '',
				name: author ? author.name : '', 
				description: author ? author.description : '',
				emailAddress: author ? author.emailAddress : '', 
				mobile: author ? author.mobile : '',
				imageUrl: author ? author.imageUrl : '',
				socialLinks: author && author.socialLinks ? author.socialLinks : [],
				userId: author ? author.userId : ''
			};

			const recordData = {
					...records,
					users
				}
			
			setRecords(recordData);
			setAuthorId(author ? author.id : '');
			setAuthor(payload);
			validate(payload);
		}
		})();

	},[router.isReady]);

	const updateValue = (field, value) => {
		const newContact = {
			...author,
			[field]: field === 'socialLinks' ? [...author.socialLinks, value] : value
		};
	
		setAuthor(newContact);
		validate(newContact);
	}

	const saveAuthorData = async() => {
		try{
			const data = {
				...author,
				mobile: author.mobile,
				emailAddress: author.emailAddress
			};
			
			authorId ? await modifyAuthor(data, authorId) : await saveAuthor(data);
			Notify('You did great', 'Data was saved') 
		} catch (error) {
			Notify(error.response.data.message, null, 6000, 'red', false)
			return
		}
	}

	const validate = (author) => {
		const newErrors = {
			slugRequired: !author.slug.trim(),
			nameRequired: !author.name.trim(), 
			descriptionRequired: !author.description.trim(), 
			emailAddressRequired: !author.emailAddress.trim(),
			//imageUrlRequired: !author.imageUrl.trim()
			// socialLinksRequired: !author.socialLinks.trim()
        };
		
        setIsFormValid(!Object.values(newErrors).filter((e) => !!e).length)
	};


	const removeButton = (name) => (
		<ActionIcon size="xs" color="blue" radius="xl" variant="transparent" onClick={() => {
			const newContact = {
				...author,
				socialLinks: author.socialLinks.filter(item => name !== item)
			};
			setAuthor(newContact);
			}}>
		  <X size={10} />
		</ActionIcon>
	);

	return (
		<Layer>

			<div className="d-flex justify-content-between p-10">
				<div className = "pointer" onClick={() => router.push('/admin/author')}>
					<ChevronLeft className="text-muted" size={18} /> <span className="text-muted">Authors</span>
				</div>
				<div>
					<Button 
						size="xs"
						className="mr-10"
						disabled={!isFormValid}
						onClick={saveAuthorData}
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

						<TextInput className={"mb-20"} label="Slug" placeholder="Slug" value={author.slug} onChange={(event) => updateValue('slug', event.currentTarget.value)} />
						
						<TextInput className={"mb-20"} label="Name" placeholder="Name" value={author.name} onChange={(event) => updateValue('name', event.currentTarget.value)} />
						
						<Textarea className={"mb-20"} 
								   label="Description" 
								   placeholder="Description" 
								   value={author.description} 
								   onChange={(event) => updateValue('description', event.currentTarget.value)} />
						
						<TextInput className={"mb-20"} label="Email Address" placeholder="emailAddress" value={author.emailAddress} onChange={(event) => updateValue('emailAddress', event.currentTarget.value)} />
						
						<TextInput className={"mb-20"} label="Contact" placeholder="Contact" value={author.mobile} onChange={(event) => updateValue('mobile', event.currentTarget.value)} />
				
						<ImageLoader 
						        type={"profile"}
								imageUrl={author.imageUrl} 
								updateCoverImage = {(url) => {updateValue('imageUrl', url)}} 
						/>

						<Select withinPortal
							label="Users"
							className={"mb-20"}
							placeholder="User"
							searchable
							nothingFound="No options"
							value={author.userId}
							onChange={(event) => updateValue('userId', event)}
							data={records.users}
							clearable
						/>	

						<div className="d-flex justify-content-between mb-20">
			
						<TextInput label="Social Links" placeholder="Social Links" style={{ width: '96%' }} ref={links}/>
					
						<ActionIcon variant="default" onClick={() => {
								updateValue('socialLinks', links.current.value)
								links.current.value = '';
							}} color="blue" style={{ marginTop: '3%' }}>
							<CirclePlus  size={40} />
						</ActionIcon>
					
						</div>
					
						<Group>
							{author.socialLinks && author.socialLinks.map((item) => 
								<Badge variant="outline"  sx={{ paddingRight: 3 }} rightSection={removeButton(item)} > {item} </Badge>
							)}
						</Group>
					</form>
					</Card>
				
			</Box>
			</Grid.Col>

            <Grid.Col span={2}></Grid.Col>

			</Grid>


		</Layer>
	);

}

export default CreateAuthor;