import {  Box, Button, Card, Grid, TextInput } from '@mantine/core';
import { useState, useEffect, useRef  } from 'react';
import Layer from "../../../components/common/layer";
import Notify from "../../../components/notification/notify";
import { ChevronLeft } from 'tabler-icons-react';
import { getContact, modifyContact, saveContact } from "../../../services/admin";
import { useRouter } from 'next/router';
import { TagsInput } from "react-tag-input-component";

function createContact() {
    
    const [contact, setContact] = useState({
		name: '', 
        emailId: '',
        designation: '',
        company: '',
        notes: '',
		tags: []
    });
	const [contactId, setContactId] = useState('');
	const [isFormValid, setIsFormValid] = useState(false);
    const router = useRouter();

    useEffect(() => {
		(async() => {
			if (router.isReady) {
			
			let contact;
			const { id } = router.query;

			if(id !== 'create') {
				contact = await getContact(id);
			}
			
			
			const payload = {
				...contact,
				name: contact ? contact.name : '', 
                emailId: contact ? contact.emailId : '', 
                designation: contact ? contact.designation : '', 
                company: contact ? contact.company : '', 
                notes: contact ? contact.notes : '', 
				tags: contact && contact.tags ? contact.tags : []
			};
			
			setContactId(contact ? contact.id : '');
			setContact(payload);
			validate(payload);

		}
		})();

	},[router.isReady]);

	const updateValue = (field, value) => {
		const newContact = {
			...contact,
			[field]: value
		};
	
		setContact(newContact);
		validate(newContact);
	}

	const saveSubscriberData = async() => {
		try{
			const data = {
				...contact
			};
			
			contactId ? await modifyContact(data, contactId) : await saveContact(data);
			Notify('You did great', 'Data was saved') 
		} catch (error) {
			Notify(error.response.data.message, null, 6000, 'red', false)
			return
		}
	}

	const validate = (contact) => {
		const newErrors = {
			nameRequired: !contact.name.trim(), 
            emailRequired: !contact.emailId.trim(),
            designationRequired: !contact.designation.trim(), 
            companyRequired: !contact.company.trim(), 
            notesRequired: !contact.notes.trim(), 
        };
		
        setIsFormValid(!Object.values(newErrors).filter((e) => !!e).length)
	};

	return (
		<Layer>
			<div className="d-flex justify-content-between p-10">
				<div className = "pointer" onClick={() => router.push('/admin/contact')}>
					<ChevronLeft className="text-muted" size={18} /> <span className="text-muted">Contacts</span>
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

						<TextInput className={"mb-20"} label="Name" placeholder="Name" value={contact.name} onChange={(event) => updateValue('name', event.currentTarget.value)} />

						<TextInput className={"mb-20"} label="Email" placeholder="Email" value={contact.emailId} onChange={(event) => updateValue('emailId', event.currentTarget.value)} />

                        <TextInput className={"mb-20"} label="Designation" placeholder="Designation" value={contact.designation} onChange={(event) => updateValue('designation', event.currentTarget.value)} />
                       
                        <TextInput className={"mb-20"} label="Company" placeholder="Company" value={contact.company} onChange={(event) => updateValue('company', event.currentTarget.value)} />
                        
                        <TextInput className={"mb-20"} label="Notes" placeholder="Notes" value={contact.notes} onChange={(event) => updateValue('notes', event.currentTarget.value)} />
						

						<span className="tag-label">Tags</span>
						<TagsInput
							className="tag-input"
							value={contact.tags}
							onChange={(tag) => {
								updateValue('tags', tag)
							}}
							name="Tags"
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

export default createContact;