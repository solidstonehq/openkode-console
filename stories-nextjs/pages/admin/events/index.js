import { useEffect, useState } from "react";
import Layer from "../../../components/common/layer";
import { getEvents } from "../../../services/admin";
import { Badge, Button, Container, Group, Image, Text } from '@mantine/core';
import { ChevronLeft, ChevronRight } from 'tabler-icons-react';
import { useRouter } from 'next/router';
import moment from 'moment';
import EventFilter from './event-filter';

function Events() {
	const router = useRouter();
	const [events, setEvents] = useState([]);
	const [skip, setSkip] = useState(0);
	const [limit, setLimit] = useState(20);
	const [nextBatchAvail, setNextBatchAvail] = useState(false);
	const [filter, setFilter] = useState({});

	useEffect(() => {
		(async() => {
			const events = await getEvents(skip, limit);
			updateState(events);
		})();
	}, []);

	const createEvent = (event) => {
		router.push({
			pathname: `/admin/events/${event ? event.id : 'create'}`
		})
	};

	const updateState = (events) => {
		setEvents(events.items || []);
		setNextBatchAvail(!!events.nextBatchAvailable);
	}

	const increment = async() => {
		setSkip(skip + limit);
		setLimit(limit);

		const events = await getEvents(skip + limit, limit, filter);
		updateState(events);
	};

	const decrement = async() => {
		setSkip(skip - limit);
		setLimit(limit);

		const events = await getEvents(skip - limit, limit, filter);
		updateState(events);
	};

	const onFilter = async(filter) => {
		setSkip(0);
		setFilter(filter);

		const events = await getEvents(0, limit, filter);
		updateState(events);
	};

	const onClearFilter = async() => {
		let filter = {}
		setFilter(filter);
		setSkip(0);

		const events = await getEvents(0, limit, filter);
		updateState(events);
	};

	const location = (event) => [event.city, event.state, event.country].filter(Boolean).join(', ');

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
								Events
							</Text>
						</div>
						<div>
							<EventFilter onFilter={onFilter} onClearFilter={onClearFilter}/>

							<Button
								onClick = {() => createEvent()}
								styles={(theme) => ({
									root: {
									backgroundColor: '#00acee',
									'&:hover': {
										backgroundColor: theme.fn.darken('#00acee', 0.05),
									},
								}
							})}>
								Add Event
							</Button>
						</div>
					</div>

					{events.length === 0 &&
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

					{events.map((event) => (
						<article key={event.id} className="hover-up-2 transition-normal wow fadeInUp  animated">
							<div className="row mb-40 list-style-2">
								<div className="col-md-4">
									<div className="post-thumb position-relative border-radius-5">
										{event.imageUrl &&
											<div className="img-hover-slide border-radius-5 position-relative" style={{ backgroundImage: `url(${event.imageUrl})` }}>

											</div>
										}
										{!event.imageUrl &&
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
											<span className="post-cat text-success">{event.eventType}</span>
											<span className="text-uppercase">{event.startAt ? moment(event.startAt).format('lll') : ''}</span>
										</div>

										<h5 className="post-title font-weight-900 mb-20">
											<a href="javascript:void(0);" onClick = {() => createEvent(event)} className="article-description">{event.title}</a>
										</h5>

										<Group spacing={8} className="mb-10">
											<Badge size="sm" variant="outline">{event.mode}</Badge>
											<Badge size="sm" variant="outline" color="grape">{event.paymentMode}</Badge>
											{(event.tags || []).map((tag) => <Badge key={tag} size="sm" color="gray">{tag}</Badge>)}
										</Group>

										<div className="entry-meta meta-1 text-uppercase">
											<span className="post-on">{event.status}</span>
											{location(event) && <span className="ml-15 text-muted">{location(event)}</span>}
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
export default Events;
