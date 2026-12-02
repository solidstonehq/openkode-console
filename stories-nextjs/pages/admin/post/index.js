import { useEffect, useState } from "react";
import Layer from "../../../components/common/layer";
import { getArticles, getCategoryMap } from "../../../services/admin";
import { getUserRole } from "../../../services/dataService";
import {  Button, Container, Image,  Text } from '@mantine/core';
import { ChevronLeft, ChevronRight } from 'tabler-icons-react';
import { useRouter } from 'next/router';
import moment from 'moment';
import ArticleFilter from './article-filter';

function Post() {
	const router = useRouter();
	const [userRole, setUserRole] = useState();
	const [articles, setArticles] = useState([]);
	const [categoryMap, setCategoryMap] = useState(new Map());
	const [skip, setSkip] = useState(0);
	const [limit, setLimit] = useState(20);
	const [nextBatchAvail, setNextBatchAvail] = useState(false);
	const [filter, setFilter] = useState({});

	useEffect(() => {
		(async() => {
			const articles = await getArticles(skip, limit);
			const categoryMap = await getCategoryMap();
			setUserRole(getUserRole());

			setArticles(articles.items);
			setCategoryMap(categoryMap);
			setNextBatchAvail(articles.nextBatchAvailable);
		})();
	}, []);

	const createStory = (article) => {
		router.push({
			pathname: `/admin/post/${article ? article.id : 'create'}`
		})
	};

	const getCategory =(categoryId) => {
		return categoryMap.get(categoryId);
	}

	const updateState = (articles) => {
		setArticles(articles.items);
		setNextBatchAvail(articles.nextBatchAvailable);
	}

	const increment = async() => {
		setSkip(skip + limit);
		setLimit(limit);

		const articles = await getArticles(skip + limit, limit, filter);
		updateState(articles);
	};

	const decrement = async() => {
		setSkip(skip - limit);
		setLimit(limit);

		const articles = await getArticles(skip - limit, limit, filter);
		updateState(articles);
	};

	const onFilter = async(filter) => {
		setSkip(0);
		setFilter(filter);

		const articles = await getArticles(0, limit, filter);
		updateState(articles);
	};

	const onClearFilter = async() => {
		let filter = {}
		setFilter(filter);
		setSkip(0);

		const articles = await getArticles(0, limit, filter);
		updateState(articles);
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
								Stories
							</Text>
						</div>
						<div>
							<ArticleFilter onFilter={onFilter} onClearFilter={onClearFilter}/>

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
								Write a story
							</Button>
						</div>
					</div>

					{articles && articles.map((story) => (
						<article className="hover-up-2 transition-normal wow fadeInUp  animated">
							<div className="row mb-40 list-style-2">
								<div className="col-md-4">
									<div className="post-thumb position-relative border-radius-5">
											{story.imageUrl && 
										<div className="img-hover-slide border-radius-5 position-relative" style={{ backgroundImage: `url(${story.imageUrl})` }}>
											
										</div>
										}
											{!story.imageUrl && 
													<div style={{ width: "20%" }}>
																<Image
																width={200}
																height={120}
																src={null}
																alt="With default placeholder"
																withPlaceholder
															/>
												</div>
										}
									</div>
								</div>
								<div className="col-md-8 align-self-center">
									<div className="post-content">
										<div className="entry-meta meta-0 font-small mb-10">
											<span className="post-cat text-success">{getCategory(story.categoryId) || 'General'}</span>
											<span className="text-uppercase">{moment(story.createdAt).format('ll')}</span>
										</div>
										
										<h5 className="post-title font-weight-900 mb-20">
											{(userRole  !== 'AUTHOR' || story.status !== 'review') &&
												<a href="javascript:void(0);" onClick = {() => createStory(story)} className="article-description">{story.title}</a>
											}
											{userRole  === 'AUTHOR' && story.status === 'review' &&
												<p className="article-description">{story.title}</p>
											}
										</h5>
										<div className="entry-meta meta-1 float-left text-uppercase">
											<span className="post-on">{story.status}</span>
										</div>
									</div>
								</div>
							</div>
						</article>
					
					))}
					
				</Container>
    		</Layer>
    	</>
    );
}
export default Post;
