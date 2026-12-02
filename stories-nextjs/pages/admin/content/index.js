import { useEffect, useRef, useState } from "react";
import Layer from "../../../components/common/layer";
import Notify from "../../../components/notification/notify";
import { getContents, importContent } from "../../../services/admin";
import { Button, Container, FileButton, Text } from '@mantine/core';
import { ChevronLeft, ChevronRight } from 'tabler-icons-react';
import { useRouter } from 'next/router';
import moment from 'moment';
import ContentFilter from './content-filter';

function Content() {
	const router = useRouter();
	const [contents, setContents] = useState([]);
	const [skip, setSkip] = useState(0);
	const [limit, setLimit] = useState(20);
	const [nextBatchAvail, setNextBatchAvail] = useState(false);
	const [filter, setFilter] = useState({});
	const [importing, setImporting] = useState(false);
	const resetRef = useRef(null);

	useEffect(() => {
		(async() => {
			const contents = await getContents(skip, limit);
			updateState(contents);
		})();
	}, []);

	const createContent = (content) => {
		router.push({
			pathname: `/admin/content/${content ? content.id : 'create'}`
		})
	};

	const updateState = (contents) => {
		setContents(contents.items || []);
		setNextBatchAvail(!!contents.nextBatchAvailable);
	}

	const importFile = async(file) => {
		if (!file) return;

		setImporting(true);
		try {
			await importContent(file);
			Notify('You did great', 'Content imported');

			setSkip(0);
			const contents = await getContents(0, limit, filter);
			updateState(contents);
		} catch (error) {
			Notify(error.response && error.response.data ? error.response.data.message : error.message, null, 6000, 'red', false);
		} finally {
			setImporting(false);
			// Lets the same file be picked again.
			resetRef.current && resetRef.current();
		}
	};

	const increment = async() => {
		setSkip(skip + limit);
		setLimit(limit);

		const contents = await getContents(skip + limit, limit, filter);
		updateState(contents);
	};

	const decrement = async() => {
		setSkip(skip - limit);
		setLimit(limit);

		const contents = await getContents(skip - limit, limit, filter);
		updateState(contents);
	};

	const onFilter = async(filter) => {
		setSkip(0);
		setFilter(filter);

		const contents = await getContents(0, limit, filter);
		updateState(contents);
	};

	const onClearFilter = async() => {
		let filter = {}
		setFilter(filter);
		setSkip(0);

		const contents = await getContents(0, limit, filter);
		updateState(contents);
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
								Content
							</Text>
						</div>
						<div>
							<ContentFilter onFilter={onFilter} onClearFilter={onClearFilter}/>

							<FileButton resetRef={resetRef} onChange={importFile}>
								{(props) => <Button {...props} variant="outline" className="mr-10" loading={importing}>Import</Button>}
							</FileButton>

							<Button
								onClick = {() => createContent()}
								styles={(theme) => ({
									root: {
									backgroundColor: '#00acee',
									'&:hover': {
										backgroundColor: theme.fn.darken('#00acee', 0.05),
									},
								}
							})}>
								Add Content
							</Button>
						</div>
					</div>

					{contents.length === 0 &&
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

					{contents.map((content) => (
						<article key={content.id} className="hover-up-2 transition-normal wow fadeInUp  animated">
							<div className="row mb-40 list-style-2">
								<div className="col-md-12 align-self-center">
									<div className="post-content">
										<div className="entry-meta meta-0 font-small mb-10">
											<span className="post-cat text-success">{content.slug}</span>
											<span className="text-uppercase">{content.createdAt ? moment(content.createdAt).format('ll') : ''}</span>
										</div>

										<h5 className="post-title font-weight-900 mb-10">
											<a href="javascript:void(0);" onClick = {() => createContent(content)} className="article-description">{content.title || content.slug}</a>
										</h5>

										{content.url &&
											<p className="text-muted font-small">{content.url}</p>
										}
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
export default Content;
