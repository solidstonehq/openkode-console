import { useEffect, useState } from "react";
import Layer from "../../../components/common/layer";
import { Button, Container,  Text } from '@mantine/core';
import { ChevronLeft, ChevronRight } from 'tabler-icons-react';
import { getAuthors } from "../../../services/admin";
import { useRouter } from 'next/router';
import moment from 'moment';

function Author() {
	const router = useRouter();
	const [authors, setAuthors] = useState([]);
	const [skip, setSkip] = useState(0);
	const [limit, setLimit] = useState(20);
	const [ nextBatchAvail, setNextBatchAvail] = useState(false);

	useEffect(() => {
		(async() => {
			const authors = await getAuthors(skip, limit);
			setAuthors(authors.items || []);
			setNextBatchAvail(!!authors.nextBatchAvailable);
		})();
	}, []);

	const createStory = (author) => {
		router.push({
			pathname: `/admin/author/${author ? author.id : 'create'}`
		})
	};

	const increment = async() => {
		setSkip(skip + limit);
		setLimit(limit);
		const authors = await getAuthors(skip + limit, limit);
		setAuthors(authors.items || []);
		setNextBatchAvail(!!authors.nextBatchAvailable);
	};

	const decrement = async() => {
		setSkip(skip - limit);
		setLimit(limit );
		const authors = await getAuthors(skip - limit, limit);
		setAuthors(authors.items || []);
		setNextBatchAvail(!!authors.nextBatchAvailable);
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
						<Button disabled={skip === 0} variant="outline" onClick={decrement} leftIcon={<ChevronLeft size={14} />}>
							Previous
						</Button>
					</div>
					<div>
						<Button disabled={!nextBatchAvail} variant="outline" onClick={increment} rightIcon={<ChevronRight size={14} />}>
							Next
						</Button>
					</div>
				</div>
				<br></br>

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
								Authors
							</Text>
						</div>
						<div>
							<Button 
								onClick = {() => createStory()}
								styles={(theme) => ({
									root: {
									backgroundColor: '#00acee',
									'&:hover': {
										backgroundColor: theme.fn.darken('#00acee', 0.05),
									},
								}
							})}>
								Add Author
							</Button>
						</div>
					</div>

					<div className="sidebar-widget widget-latest-posts mb-50 wow fadeInUp animated">
						<div className="post-block-list post-module-2">
							<ul className="list-post">
							{authors.length === 0 &&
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
                                    No data to display
                                </Text>
                                }
								{authors && authors.map((author) => (
									<li className="mb-30 wow fadeInUp animated">
									<div className="d-flex bg-white has-border p-25 hover-up transition-normal border-radius-5">
										<div className="post-thumb post-thumb-96 d-flex mr-15 border-radius-5 img-hover-scale overflow-hidden">

												<img
													src={author.imageUrl}
													alt=""
												/>
											
										</div>
										<div className="post-content media-body">
											<p className="mb-10">
													<a href="javascript:void(0);" onClick = {() => createStory(author)}>
													<strong>
														{author.name}
													</strong>
												</a>
												
												<span className="ml-15 font-small text-muted has-dot">
												{moment(author.createdAt).format('ll')}
												</span>
											</p>
											<p className="text-muted font-small article-description">
												{author.description}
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
export default Author;
