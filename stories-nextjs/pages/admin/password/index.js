import { useState } from "react";
import Layer from "../../../components/common/layer";
import { changePassword } from "../../../services/admin";
import {  Button,Box, Container,  Text,Card, Grid, PasswordInput } from '@mantine/core';
import Notify from "../../../components/notification/notify";

function Post() {

    const [oldPassword, setOldPassword] = useState('');
	const [newPassword, setNewPassword] = useState('');
	const [confirmPassword, setConfirmPassword] = useState('');

    const updatePassword = async() => {
        try {

			if (newPassword !== confirmPassword) {
				Notify('Password Mismatch', 'Please make sure your password match', 6000, 'red', false) 
			}

            const data = {
                oldPassword: oldPassword.trim(), 
                newPassword: newPassword.trim()
            };
            
            const response = await changePassword(data)
            Notify('You did great', 'Password changed successfully') 
        } catch (error) {
            Notify(error.response.data.message, null, 6000, 'red', false)
            return
        }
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
								Change Password
							</Text>
						</div>
                        <div>
							<Button 
                                onClick = {() => updatePassword()}
                                disabled={!(oldPassword && newPassword)}
								styles={(theme) => ({
									root: {
									backgroundColor: '#00acee',
									'&:hover': {
										backgroundColor: theme.fn.darken('#00acee', 0.05),
									},
								}
							})}>
								Save
							</Button>
						</div>
					</div>

					<div className="sidebar-widget widget-latest-posts mb-50 wow fadeInUp animated">
                    <Grid grow>
			<Grid.Col span={2}></Grid.Col>

            <Grid.Col span={8}>
			<Box>
				
				<Card shadow="sm" p="lg">
					<form>

					<PasswordInput className={"mb-20"} label="Old Password" placeholder="Old Password" value={oldPassword} onChange={(event) => setOldPassword(event.currentTarget.value)}  withAsterisk/>

					<PasswordInput className={"mb-20"} label="New Password" placeholder="New Password" value={newPassword} onChange={(event) => setNewPassword(event.currentTarget.value)}  withAsterisk/>

					<PasswordInput className={"mb-20"} label="Confirm Password" placeholder="Confirm Password" value={confirmPassword} onChange={(event) => setConfirmPassword(event.currentTarget.value)}  withAsterisk/>

					</form>
					</Card>
				
			</Box>
			</Grid.Col>

            <Grid.Col span={2}></Grid.Col>

			</Grid>
					</div>
				</Container>
    		</Layer>
    	</>
    );
}
export default Post;
