import {  Box, Button, Card, Grid, TextInput, Textarea } from '@mantine/core';
import { useState, useEffect } from 'react';
import Layer from "../../../components/common/layer";
import Notify from "../../../components/notification/notify";
import { ChevronLeft } from 'tabler-icons-react';
import { getScript, modifyScript, saveScript } from "../../../services/admin";
import { useRouter } from 'next/router';

function createScript() {
    
    const [script, setScript] = useState({
		slug: '',
        description: '',
        content: ''
    });
	const [scriptId, setScriptId] = useState('');
	const [isFormValid, setIsFormValid] = useState(false);
    const router = useRouter();

    useEffect(() => {
		(async() => {
			if (router.isReady) {
			
			let script;
			const { id } = router.query;

			if(id !== 'create') {
				script = await getScript(id);
			}
			
			
			const payload = {
				...script,
				slug: script ? script.slug : '',
                description: script ? script.description : '',
                content: script ? script.content : ''
			};
			
			setScriptId(script ? script.id : '');
			setScript(payload);
			validate(payload);

		}
		})();

	},[router.isReady]);

	const updateValue = (field, value) => {
		const newScript = {
			...script,
			[field]:  value
		};
	
		setScript(newScript);
		validate(newScript);
	}

	const saveScriptData = async() => {
        scriptId ? await modifyScript(script, scriptId) : await saveScript(script);
		Notify('You did great', 'Data was saved') 
	}

	const validate = (script) => {
		const newErrors = {
			slugRequired: !script.slug.trim(),
            descriptionRequired: !script.description.trim(),
            contentRequired: !script.content.trim()
        };
		
        setIsFormValid(!Object.values(newErrors).filter((e) => !!e).length)
	};

	return (
		<Layer>

			<div className="d-flex justify-content-between p-10">
				<div className = "pointer" onClick={() => router.push('/admin/script')}>
					<ChevronLeft className="text-muted" size={18} /> <span className="text-muted">Script</span>
				</div>
				<div>
					<Button 
						size="xs"
						className="mr-10"
						disabled={!isFormValid}
						onClick={saveScriptData}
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

						<TextInput className={"mb-20"} label="Slug" placeholder="Slug" value={script.slug} onChange={(event) => updateValue('slug', event.currentTarget.value)} />
						
						<TextInput className={"mb-20"} label="Description" placeholder="Description" value={script.description} onChange={(event) => updateValue('description', event.currentTarget.value)} />

						<Textarea className={"mb-20"} label="Content" placeholder="Content" minRows={4} maxRows={6} value={script.content} onChange={(event) => updateValue('content', event.currentTarget.value)} />
					</form>
					</Card>
				
			</Box>
			</Grid.Col>

            <Grid.Col span={2}></Grid.Col>

			</Grid>


		</Layer>
	);

}

export default createScript;