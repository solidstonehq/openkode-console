import { useEffect, useState } from "react";
import Layer from "../../../components/common/layer";
import { Button, Container,  Text, Table, Image } from '@mantine/core';
import { getPages } from "../../../services/admin";
import { useRouter } from 'next/router';

function Page() {
	const router = useRouter();
	const [pages, setPages] = useState([]);

	useEffect(() => {
		(async() => {
            const pages = await getPages();
			setPages(pages);
		})();
	}, []);

	const createPage = (page) => {
		router.push({
			pathname: `/admin/page/${page ? page.id : 'create'}`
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
								Pages
							</Text>
						</div>
						<div>
							<Button 
								onClick = {() => createPage()}
								styles={(theme) => ({
									root: {
									backgroundColor: '#00acee',
									'&:hover': {
										backgroundColor: theme.fn.darken('#00acee', 0.05),
									},
								}
							})}>
								Add Page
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
                                {pages.length === 0 &&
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
                                    No pages to display
                                </Text>
                                }
								{pages && pages.map((page) => (
									<tr key={page.slug}>
									<td>{page.title}</td>
									<td>
									<a href="javascript:void(0);" onClick = {() => createPage(page)}>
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
export default Page;
