import { useEffect, useState } from "react";
import Layer from "../../../components/common/layer";
import { Button, Container,  Text } from '@mantine/core';
import { getSettings } from "../../../services/admin";
import { useRouter } from 'next/router';

function Settings() {
	const router = useRouter();
	const [settings, setSettings] = useState([]);

	useEffect(() => {
		(async() => {
            const settings = await getSettings();
			setSettings(settings);
		})();
	}, []);

	const createSettings = (settings) => {
		router.push({
			pathname: `/admin/settings/${settings ? settings.id : 'create'}`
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
								Settings
							</Text>
						</div>
						<div>
							<Button 
								onClick = {() => createSettings()}
								styles={(theme) => ({
									root: {
									backgroundColor: '#00acee',
									'&:hover': {
										backgroundColor: theme.fn.darken('#00acee', 0.05),
									},
								}
							})}>
								Add Settings
							</Button>
						</div>
					</div>

					<div className="sidebar-widget widget-latest-posts mb-50 wow fadeInUp animated">
						<div className="post-block-list post-module-2">
							<ul className="list-post">
                                {settings.length === 0 &&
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
                                    No settings to display
                                </Text>
                                }
								{settings && settings.map((settings) => (
									<li className="mb-30 wow fadeInUp animated">
									<div className="d-flex bg-white has-border p-25 hover-up transition-normal border-radius-5">
										<div className="post-content media-body">
											<p className="mb-10">
													<a href="javascript:void(0);" onClick = {() => createSettings(settings)}>
													<strong>
														{settings.type}
													</strong>
												</a>
											</p>
										</div>
									</div>
								</li>
							
								))}
							</ul>
						</div>
					</div>
				</Container>
    		</Layer>
    	</>
    );
}
export default Settings;
