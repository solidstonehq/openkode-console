import {  Box, Button, Card, Grid, TextInput } from '@mantine/core';
import { useState, useEffect } from 'react';
import Layer from "../../../components/common/layer";
import Notify from "../../../components/notification/notify";
import { ChevronLeft } from 'tabler-icons-react';
import { getSetting, modifySetting, saveSetting } from "../../../services/admin";
import { useRouter } from 'next/router';

function createSetting() {
    
    const [setting, setSetting] = useState({
		type: '',
        value: '',
    });
	const [settingId, setSettingId] = useState('');
	const [isFormValid, setIsFormValid] = useState(false);
    const router = useRouter();

    useEffect(() => {
		(async() => {
			if (router.isReady) {
			
			let setting;
			const { id } = router.query;

			if(id !== 'create') {
				setting = await getSetting(id);
			}
			
			
			const payload = {
				...setting,
				type: setting ? setting.type : '',
                value: setting ? setting.value : ''
			};
			
			setSettingId(setting ? setting.id : '');
			setSetting(payload);
			validate(payload);

		}
		})();

	},[router.isReady]);

	const updateValue = (field, value) => {
		const newSetting = {
			...setting,
			[field]:  value
		};
	
		setSetting(newSetting);
		validate(newSetting);
	}

	const savePageData = async() => {
		try{
			settingId ? await modifySetting(setting, settingId) : await saveSetting(setting);
			Notify('You did great', 'Data was saved') 
		} catch (error) {
			Notify(error.response.data.message, null, 6000, 'red', false)
			return
		}
	}

	const validate = (setting) => {
		const newErrors = {
			slugRequired: !setting.type.trim(),
            titleRequired: !setting.value.trim()
        };
		
        setIsFormValid(!Object.values(newErrors).filter((e) => !!e).length)
	};

	return (
		<Layer>

			<div className="d-flex justify-content-between p-10">
				<div className = "pointer" onClick={() => router.push('/admin/settings')}>
					<ChevronLeft className="text-muted" size={18} /> <span className="text-muted">Setting</span>
				</div>
				<div>
					<Button 
						size="xs"
						className="mr-10"
						disabled={!isFormValid}
						onClick={savePageData}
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

						<TextInput className={"mb-20"} label="Type" placeholder="Type" value={setting.type} onChange={(event) => updateValue('type', event.currentTarget.value)} />
						
						<TextInput className={"mb-20"} label="Value" placeholder="Value" value={setting.value} onChange={(event) => updateValue('value', event.currentTarget.value)} />

						
					</form>
					</Card>
				
			</Box>
			</Grid.Col>

            <Grid.Col span={2}></Grid.Col>

			</Grid>


		</Layer>
	);

}

export default createSetting;