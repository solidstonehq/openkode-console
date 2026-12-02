import { useEffect, useState } from "react";
import Layer from "../../../components/common/layer";
import { Button, Container,  Text } from '@mantine/core';
import { ChevronLeft, ChevronRight } from 'tabler-icons-react';
import { getProjects } from "../../../services/admin";
import { useRouter } from 'next/router';
import moment from 'moment';
import ProjectFilter from './project-filter'

function Project() {
	const router = useRouter();
	const [projects, setProjects] = useState([]);
	const [skip, setSkip] = useState(0);
	const [limit, setLimit] = useState(20);
	const [ nextBatchAvail, setNextBatchAvail] = useState(false);
	const [filter, setFilter] = useState({});

	useEffect(() => {
		(async() => {
			const projects = await getProjects(skip, limit);
			setProjects(projects.items);
			setNextBatchAvail(projects.nextBatchAvailable);
		})();
	}, []);

	const createProject = (project) => {
		router.push({
			pathname: `/admin/project/${project ? project.id : 'create'}`
		})
	};

	const updateState = (projects) => {
		setProjects(projects.items);
		setNextBatchAvail(projects.nextBatchAvailable);
	}

	const increment = async() => {
		setSkip(skip + limit);
		setLimit(limit);

		const projects = await getProjects(skip + limit, limit, filter );
		updateState(projects);
	};

	const decrement = async() => {
		setSkip(skip - limit);
		setLimit(limit);

		const projects = await getProjects(skip - limit, limit, filter);
		updateState(projects);
	};

	const onFilter = async(filter) => {
		setSkip(0);
		setFilter(filter);

		const projects = await getProjects(0, limit, filter);
		updateState(projects);
	};

	const onClearFilter = async() => {
		let filter = {}
		setFilter(filter);
		setSkip(0);

		const projects = await getProjects(0, limit, filter);
		updateState(projects);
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
								Projects
							</Text>
						</div>
						<div>
							<ProjectFilter onFilter={onFilter} onClearFilter={onClearFilter}/>

							<Button 
								onClick = {() => createProject()}
								styles={(theme) => ({
									root: {
									backgroundColor: '#00acee',
									'&:hover': {
										backgroundColor: theme.fn.darken('#00acee', 0.05),
									},
								}
							})}>
								Add Project
							</Button>
						</div>
					</div>

					<div className="sidebar-widget widget-latest-posts mb-50 wow fadeInUp animated">
						<div className="post-block-list post-module-2">
							<ul className="list-post">
							{projects.length === 0 &&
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
								{projects && projects.map((project) => (
									<li className="mb-30 wow fadeInUp animated">
									<div className="d-flex bg-white has-border p-25 hover-up transition-normal border-radius-5">
										<div className="post-thumb post-thumb-96 d-flex mr-15 border-radius-5 img-hover-scale overflow-hidden">

												<img
													src={project.imageUrl}
													alt=""
												/>
											
										</div>
										<div className="post-content media-body">
											<p className="mb-10">
													<a href="javascript:void(0);" onClick = {() => createProject(project)}>
													<strong>
														{project.title}
													</strong>
												</a>												
											</p>

											<p>
												<span className="font-small text-muted">
												{moment(project.createdAt).format('ll')}
												</span>

												<span className="ml-15 font-small text-uppercase text-success has-dot">
												{project.status}
												</span>
											</p>

											<p className="text-muted font-small article-description">
												{project.description}
											</p>

											<Button size="xs" variant="outline" onClick={() => router.push(`/admin/project/releases/${project.id}`)}>
												Releases
											</Button>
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
export default Project;
