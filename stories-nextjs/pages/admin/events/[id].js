import { Button, Card, Grid, Group } from '@mantine/core';
import { useState, useEffect } from 'react';
import { Box, Select, TextInput } from '@mantine/core';
import { ChevronLeft, Wand } from 'tabler-icons-react';
import { deleteEvent, fetchEventDetails, getEvent, getEventModes, getEventTypes, getPaymentModes, getStatus, modifyEvent, saveEvent } from "../../../services/admin";
import { useRouter } from 'next/router';
import Layer from "../../../components/common/layer";
import DeleteButton from "../../../components/common/DeleteButton";
import CreateStory from "../post/create-story";
import ImageLoader from "../../../components/common/imageLoader";
import Notify from "../../../components/notification/notify";
import DateTimeInput from "../../../components/common/dateTimeInput";
import { cleanSlug, eventSlugify, randomSuffix, slugify } from "../../../services/utils";
import { buildFill, mapEventNode } from "../../../services/eventParser";
import { TagsInput } from "react-tag-input-component";

// Backend timestamps carry no zone ("2026-10-20T13:18:27"); the form keeps them as "YYYY-MM-DDTHH:mm" and shows them as DD/MM/YYYY HH:mm.
const toInputValue = (value) => value ? value.substring(0, 16) : '';
const toTimestamp = (value) => value ? (value.length === 16 ? `${value}:00` : value) : null;

function Event() {
	const [event, setEvent] = useState({
		slug: '',
		title: '',
		content: '',
		startAt: '',
		endAt: '',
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
		sourceUrl: '',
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
	const [dateErrors, setDateErrors] = useState({});
	// Existing events keep their slug; new ones follow the title (plus a random suffix) until the slug is edited by hand.
	const [slugEdited, setSlugEdited] = useState(false);
	// Fixed for this form, so the slug doesn't change on every keystroke.
	const [slugSuffix] = useState(() => randomSuffix());
	const [filling, setFilling] = useState(false);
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
					sourceUrl: text('sourceUrl'),
					imageUrl: text('imageUrl'),
					status: text('status'),
					tags: existing && existing.tags ? existing.tags : []
				};

				setRecords({ eventTypes, modes, paymentModes, status });
				setEventId(existing ? existing.id : '');
				setSlugEdited(!!existing);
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

	const updateValues = (changes) => {
		const newEvent = {
			...event,
			...changes
		};

		setEvent(newEvent);
		validate(newEvent);
	}

	const updateValue = (field, value) => updateValues({ [field]: value });

	const updateTitle = (title) => {
		updateValues(slugEdited ? { title } : { title, slug: eventSlugify(title, slugSuffix) });
	}

	const updateSlug = (value) => {
		const slug = cleanSlug(value);
		setSlugEdited(slug !== '');
		updateValue('slug', slug);
	}

	// Reads the event details published on the Event URL and Source URL pages and fills the fields that are still empty.
	const fillFromUrls = async() => {
		const urls = [...new Set([event.eventUrl, event.sourceUrl].map((url) => url.trim()).filter(Boolean))];

		setFilling(true);
		try {
			const results = await fetchEventDetails(urls);
			const changes = buildFill(event, results.filter((result) => result.event).map((result) => mapEventNode(result.event)));

			if (changes.title && !slugEdited) {
				changes.slug = eventSlugify(changes.title, slugSuffix);
			}

			if (Object.keys(changes).length > 0) {
				updateValues(changes);
				Notify('Form filled', `${Object.keys(changes).length} fields were filled from the page`);
			} else {
				const failed = results.find((result) => result.error);
				Notify(failed ? failed.error : 'No new event details found on the page', null, 6000, 'red', false);
			}
		} catch (error) {
			Notify(error.message, null, 6000, 'red', false);
		} finally {
			setFilling(false);
		}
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
		<TextInput
				   label={label}
				   placeholder={placeholder || label}
				   value={event[field]}
				   onChange={(e) => updateValue(field, e.currentTarget.value)}
				   {...props} />
	);

	const select = (label, field, data) => (
		<Select withinPortal
			label={label}
			placeholder={label}
			searchable
			nothingFound="No options"
			value={event[field] || null}
			onChange={(value) => updateValue(field, value || '')}
			data={data}
		/>
	);

	const dateTime = (label, field) => (
		<DateTimeInput
			label={label}
			value={event[field]}
			onChange={(value) => updateValue(field, value)}
			onErrorChange={(hasError) => setDateErrors((current) => ({ ...current, [field]: hasError }))}
		/>
	);

	// Grid cell: full width on small screens, `md` of 12 columns on larger ones.
	const col = (md, children) => (
		<Grid.Col span={12} md={md}>
			{children}
		</Grid.Col>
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
						disabled={!isFormValid || Object.values(dateErrors).some(Boolean)}
						>
						Save Event
					</Button>
					{eventId &&
						<DeleteButton onSuccess={() => remove()} onCancel={() => {}} header={'Event'} />
					}
				</div>
			</div>


			<Box p="md">
			<form>

				<Card shadow="sm" p="lg" className="mb-20">
					<TextInput className={"mb-20"}
							   label="Title"
							   placeholder="Title"
							   value={event.title}
							   onChange={(e) => updateTitle(e.currentTarget.value)} />

					<TextInput className={"mb-20"}
							   label="Slug"
							   placeholder="slug-is-generated-from-the-title"
							   value={event.slug}
							   onChange={(e) => updateSlug(e.currentTarget.value)}
							   onBlur={() => updateValue('slug', slugify(event.slug))} />

					<Grid>
						{col(6, text('Event URL', 'eventUrl', 'https://'))}
						{col(6, text('Source URL', 'sourceUrl', 'https://'))}
					</Grid>

					<Group position="right" mt="md">
						<Button size="xs" variant="outline"
								leftIcon={<Wand size={14} />}
								loading={filling}
								disabled={!event.eventUrl.trim() && !event.sourceUrl.trim()}
								onClick={fillFromUrls}>
							Auto-fill from URLs
						</Button>
					</Group>
				</Card>

				<Card shadow="sm" p="lg" className="mb-20">
					<Grid>
						{col(3, select('Event Type', 'eventType', records.eventTypes))}
						{col(3, select('Mode', 'mode', records.modes))}
						{col(3, select('Payment Mode', 'paymentMode', records.paymentModes))}
						{col(3, select('Status', 'status', records.status))}

						{col(6, dateTime('Start', 'startAt'))}
						{col(6, dateTime('End', 'endAt'))}
					</Grid>
				</Card>

				<Card shadow="sm" p="lg" className="mb-20">
					<Grid>
						{col(12, text('Venue', 'venue'))}

						{col(4, text('City', 'city'))}
						{col(4, text('State', 'state'))}
						{col(4, text('Country', 'country'))}
					</Grid>
				</Card>

				<Card shadow="sm" p="lg" className="mb-20">
					<Grid>
						{col(6, text('Organizer Name', 'organizerName'))}
						{col(6, text('Organizer URL', 'organizerUrl', 'https://'))}
					</Grid>
				</Card>

				<Card shadow="sm" p="lg" className="mb-20">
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
				</Card>

				<CreateStory  content = {event.content} postContent = {(val) => {
					updateValue('content', val)
				}}/>

			</form>
			</Box>


		</Layer>
	);

}

export default Event;
