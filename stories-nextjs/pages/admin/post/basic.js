import { useForm } from '@mantine/form';
import { useState } from 'react';
import { Box, TextInput, Button, Group } from '@mantine/core';

function Basic({changeTab}) {
	const [basic, setBasic] = useState({
		name: '', 
		subheading: '', 
		author: ''
	});

	const form = useForm({
		initialValues: { name: '', subheading: '', author: ''},
		validate: (values) => ({
			name: values.name.length < 2 ? 'Too short name' : null,
			subheading: values.subheading.length < 2 ? 'Too short name' : null,
			author: values.author.length < 2 ? 'Too short name' : null,
		}),
	});

	const updateValue = (field, value) => {

		const newContact = {
			...basic,
			[field]: value
		};

		setBasic(newContact);

	}


  return (
	<Box sx={{ maxWidth: 640 }} style={{ margin: 25 }}>

		<form>
			<TextInput label="Name" placeholder="Name" value={basic.name} onChange={(event) => updateValue('name', event.currentTarget.value)} />
			<br></br>
			<TextInput label="Subheading" placeholder="Subheading" value={basic.subheading} onChange={(event) => updateValue('subheading', event.currentTarget.value)}/>
			<br></br>
			<TextInput label="Author" placeholder="Author" value={basic.author} onChange={(event) => updateValue('author', event.currentTarget.value)} />

			<Group position="right" mt="md">
			<Button onClick ={() => changeTab(basic)}>Next</Button>
			</Group>
		</form>
	</Box>
  );
}

export default Basic;