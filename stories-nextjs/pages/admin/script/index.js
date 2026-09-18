import { useEffect, useState } from "react";
import Layer from "../../../components/common/layer";
import { Button, Container,  Text, Table, Image } from '@mantine/core';
import { getScripts } from "../../../services/admin";
import { useRouter } from 'next/router';

function Script() {
	const router = useRouter();
	const [scripts, setScripts] = useState([]);

	useEffect(() => {
		(async() => {
            const scripts = await getScripts();
			setScripts(scripts);
		})();
	}, []);

	const createScripts = (scripts) => {
		router.push({
			pathname: `/admin/script/${scripts ? scripts.id : 'create'}`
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
								Scripts
							</Text>
						</div>
						<div>
							<Button 
								onClick = {() => createScripts()}
								styles={(theme) => ({
									root: {
									backgroundColor: '#00acee',
									'&:hover': {
										backgroundColor: theme.fn.darken('#00acee', 0.05),
									},
								}
							})}>
								Add Script
							</Button>
						</div>
					</div>

					<div className="sidebar-widget widget-latest-posts mb-50 wow fadeInUp animated">
						<div className="post-block-list post-module-2">
						   <Table>
								<thead>
									<tr>
										<th>Name</th>
										<th></th>
									</tr>
								</thead>
								<tbody>
                                {scripts.length === 0 &&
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
                                    No scripts to display
                                </Text>
                                }
								{scripts && scripts.map((script) => (
									<tr key={script.slug}>
									<td>{script.description}</td>
									<td>
									<a href="javascript:void(0);" onClick = {() => createScripts(script)}>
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
export default Script;
