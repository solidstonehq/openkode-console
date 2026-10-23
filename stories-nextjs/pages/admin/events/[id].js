import { Button, Grid, Card } from '@mantine/core';
import { useState, useEffect } from 'react';
import { Box, Select, TextInput } from '@mantine/core';
import { ChevronLeft } from 'tabler-icons-react';
import { deleteEvent, getEvent, getEventModes, getEventTypes, getPaymentModes, getStatus, modifyEvent, saveEvent } from "../../../services/admin";
import { useRouter } from 'next/router';
import Layer from "../../../components/common/layer";
import DeleteButton from "../../../components/common/DeleteButton";
import CreateStory from "../post/create-story";
import ImageLoader from "../../../components/common/imageLoader";
import Notify from "../../../components/notification/notify";
import { TagsInput } from "react-tag-input-component";

// Backend timestamps carry no zone ("2026-10-20T13:18:27"); datetime-local needs "YYYY-MM-DDTHH:mm".
const toInputValue = (value) => value ? value.substring(0, 16) : '';
const toTimestamp = (value) => value ? (value.length === 16 ? `${value}:00` : value) : null;

function Event() {
	const [event, setEvent] = useState({
		slug: '',
		title: '',
		content: '',
		startAt: '',
		endAt: '',
		timezone: '',
		eventType: '',
		mode: '',
		paymentMode: '',
		city: '',
		state: '',
		country: '',
		venue: '',
		organizerName: '',
		organizerUrl: '',
		eventUrl: '',
		imageUrl: '',
		status: '',
		tags: []
	});

	const [records, setRecords] = useState({
		eventTypes: [],
		modes: [],
		paymentModes: [],
		status: [],
	});

	const [eventId, setEventId] = useState('');
	const [isFormValid, setIsFormValid] = useState(false);
	const router = useRouter();

	useEffect(() => {
		(async() => {
			if (router.isReady) {

			let existing;
			const { id } = router.query;

			try {
				if(id !== 'create') {
					existing = await getEvent(id);
				}

				const eventTypes = await getEventTypes();
				const modes = await getEventModes();
				const paymentModes = await getPaymentModes();
				const status = await getStatus();

				const text = (field) => existing && existing[field] ? existing[field] : '';

				const payload = {
					...existing,
					slug: text('slug'),
					title: text('title'),
					content: text('content'),
					startAt: toInputValue(text('startAt')),
					endAt: toInputValue(text('endAt')),
					timezone: existing ? text('timezone') : Intl.DateTimeFormat().resolvedOptions().timeZone,
					eventType: text('eventType'),
					mode: text('mode'),
					paymentMode: text('paymentMode'),
					city: text('city'),
					state: text('state'),
					country: text('country'),
					venue: text('venue'),
					organizerName: text('organizerName'),
					organizerUrl: text('organizerUrl'),
					eventUrl: text('eventUrl'),
					imageUrl: text('imageUrl'),
					status: text('status'),
					tags: existing && existing.tags ? existing.tags : []
				};

				setRecords({ eventTypes, modes, paymentModes, status });
				setEventId(existing ? existing.id : '');
				setEvent(payload);
				validate(payload);
			} catch (error) {
				console.error('Failed to load event data:', error);
			}

		}
		})();

	},[router.isReady]);

	const validate = (event) => {
		const newErrors = {
			slugRequired: !event.slug.trim(),
			titleRequired: !event.title.trim(),
			startAtRequired: !event.startAt,
			eventTypeRequired: !event.eventType,
			modeRequired: !event.mode,
			paymentModeRequired: !event.paymentMode,
        };

		setIsFormValid(!Object.values(newErrors).filter((e) => !!e).length)
	};

	const updateValue = (field, value) => {
		const newEvent = {
			...event,
			[field]:  value
		};

		setEvent(newEvent);
		validate(newEvent);
	}

	const saveEventData = async() => {
		try{
			const data = {
				...event,
				startAt: toTimestamp(event.startAt),
				endAt: toTimestamp(event.endAt)
			};

			if(eventId) {
				await modifyEvent(data, eventId);
			} else {
				await saveEvent(data);
				router.push('/admin/events');
			}
			Notify('You did great', 'Data was saved')
		} catch (error) {
			Notify(error.response ? error.response.data.message : error.message, null, 6000, 'red', false)
			return
		}
	}

	const remove = async() => {
		if(!eventId) return;
		await deleteEvent(eventId);
		Notify('You did great', 'Event Deleted')
		router.push('/admin/events')
	}

	const text = (label, field, placeholder, props = {}) => (
		<TextInput className={"mb-20"}
				   label={label}
				   placeholder={placeholder || label}
				   value={event[field]}
				   onChange={(e) => updateValue(field, e.currentTarget.value)}
				   {...props} />
	);

	const select = (label, field, data) => (
		<Select
			label={label}
			className={"mb-20"}
			placeholder={label}
			searchable
			nothingFound="No options"
			value={event[field] || null}
			onChange={(value) => updateValue(field, value || '')}
			data={data}
		/>
	);

	return (
		<Layer>
			<div className="d-flex justify-content-between p-10">
				<div className = "pointer" onClick={() => router.push('/admin/events')}>
					<ChevronLeft className="text-muted" size={18} /> <span className="text-muted">Events</span>
				</div>
				<div>
					<Button
						size="xs"
						className="mr-10"
						onClick={saveEventData}
						disabled={!isFormValid}
						>
						Save Event
					</Button>
					{eventId &&
						<DeleteButton onSuccess={() => remove()} onCancel={() => {}} header={'Event'} />
					}
				</div>
			</div>


			<Grid grow>
			<Grid.Col span={3}>

			<Box>

			<Card shadow="sm" p="lg">
				<form>

				{text('Slug', 'slug')}
				{text('Title', 'title')}

				{select('Event Type', 'eventType', records.eventTypes)}
				{select('Mode', 'mode', records.modes)}
				{select('Payment Mode', 'paymentMode', records.paymentModes)}
				{select('Status', 'status', records.status)}

				{text('Start', 'startAt', null, { type: 'datetime-local' })}
				{text('End', 'endAt', null, { type: 'datetime-local' })}
				{text('Timezone', 'timezone', 'Asia/Kolkata')}

				{text('Venue', 'venue')}
				{text('City', 'city')}
				{text('State', 'state')}
				{text('Country', 'country')}

				{text('Organizer Name', 'organizerName')}
				{text('Organizer URL', 'organizerUrl', 'https://')}
				{text('Event URL', 'eventUrl', 'https://')}

				<ImageLoader
					type={"events"}
					imageUrl={event.imageUrl}
					updateCoverImage = {(url) => { updateValue('imageUrl', url) }}
				/>

				<span className="tag-label">Tags</span>
				<TagsInput
					className="tag-input"
					value={event.tags}
					onChange={(tag) => {
						updateValue('tags', tag)
					}}
					name="Tags"
				/>

				</form>
				</Card>

			</Box>
			</Grid.Col>

			<Grid.Col span={9}>
				<CreateStory  content = {event.content} postContent = {(val) => {
					updateValue('content', val)
				}}/>
			</Grid.Col>

			</Grid>


		</Layer>
	);

}

export default Event;
