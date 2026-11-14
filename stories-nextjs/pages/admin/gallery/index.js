import { useEffect, useState } from "react";
import Layer from "../../../components/common/layer";
import ImageLoader from "../../../components/common/imageLoader";
import Notify from "../../../components/notification/notify";
import { deleteImage, getImages, modifyImage, saveImage } from "../../../services/admin";
import { ActionIcon, Badge, Button, Card, Container, Group, Image, Modal, SimpleGrid, Text } from '@mantine/core';
import { openConfirmModal } from '@mantine/modals';
import { ChevronLeft, ChevronRight, Copy, Edit, Trash } from 'tabler-icons-react';
import { TagsInput } from "react-tag-input-component";
import GalleryFilter from './gallery-filter';

const LIMIT = 12;
const MAX_TAGS = 4;

function Gallery() {
	const [images, setImages] = useState([]);
	const [skip, setSkip] = useState(0);
	const [nextBatchAvail, setNextBatchAvail] = useState(false);
	const [filter, setFilter] = useState({});

	const [addOpened, setAddOpened] = useState(false);
	const [newImage, setNewImage] = useState({ imageUrl: '', tags: [] });
	const [editing, setEditing] = useState(null);

	const load = async(from, filter) => {
		const data = await getImages(from, LIMIT, filter);
		setImages(data.items || []);
		setNextBatchAvail(!!data.nextBatchAvailable);
	};

	useEffect(() => {
		load(0, {});
	}, []);

	const showError = (error) => Notify(error.response ? error.response.data.message : error.message, null, 6000, 'red', false);

	const increment = async() => {
		setSkip(skip + LIMIT);
		await load(skip + LIMIT, filter);
	};

	const decrement = async() => {
		setSkip(skip - LIMIT);
		await load(skip - LIMIT, filter);
	};

	const onFilter = async(filter) => {
		setSkip(0);
		setFilter(filter);
		await load(0, filter);
	};

	const onClearFilter = async() => {
		setSkip(0);
		setFilter({});
		await load(0, {});
	};

	const copyUrl = async(imageUrl) => {
		try {
			await navigator.clipboard.writeText(imageUrl);
			Notify('Copied', 'Image URL copied to clipboard', 1500);
		} catch (error) {
			showError(error);
		}
	};

	const openAdd = () => {
		setNewImage({ imageUrl: '', tags: [] });
		setAddOpened(true);
	};

	const add = async() => {
		try {
			await saveImage({ imageUrl: newImage.imageUrl, tags: newImage.tags });
			setAddOpened(false);
			Notify('You did great', 'Image was added');
			setSkip(0);
			await load(0, filter);
		} catch (error) {
			showError(error);
		}
	};

	const saveTags = async() => {
		try {
			await modifyImage({ tags: editing.tags }, editing.id);
			setEditing(null);
			Notify('You did great', 'Tags were saved');
			await load(skip, filter);
		} catch (error) {
			showError(error);
		}
	};

	const remove = async(image) => {
		try {
			await deleteImage(image.id);
			Notify('You did great', 'Image Deleted');
			await load(skip, filter);
		} catch (error) {
			showError(error);
		}
	};

	const confirmDelete = (image) => {
		openConfirmModal({
			title: 'Delete Image',
			centered: true,
			children: <Text size="sm">Are you sure you want to delete?</Text>,
			labels: { confirm: 'Delete', cancel: "No don't delete it" },
			confirmProps: { color: 'red' },
			onConfirm: () => remove(image),
		});
	};

    return (
        <>
        	<Layer>
				<Container
					size="xl"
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

					<div className="d-flex justify-content-between mb-20">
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
								Gallery
							</Text>
						</div>
						<div>
							<GalleryFilter onFilter={onFilter} onClearFilter={onClearFilter}/>

							<Button
								onClick = {openAdd}
								styles={(theme) => ({
									root: {
									backgroundColor: '#00acee',
									'&:hover': {
										backgroundColor: theme.fn.darken('#00acee', 0.05),
									},
								}
							})}>
								Add Image
							</Button>
						</div>
					</div>

					{images.length === 0 &&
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

					<SimpleGrid cols={4} breakpoints={[{ maxWidth: 'md', cols: 3 }, { maxWidth: 'sm', cols: 2 }]}>
						{images.map((image) => (
							<Card key={image.id} shadow="sm" p="sm" withBorder>
								<Card.Section>
									<Image src={image.imageUrl} height={160} alt="" withPlaceholder />
								</Card.Section>

								<Group spacing={4} mt="sm" style={{ minHeight: 24 }}>
									{(image.tags || []).slice(0, MAX_TAGS).map((tag) => <Badge key={tag} size="sm">{tag}</Badge>)}
									{(image.tags || []).length > MAX_TAGS &&
										<Badge size="sm" color="gray" title={image.tags.slice(MAX_TAGS).join(', ')}>+{image.tags.length - MAX_TAGS}</Badge>
									}
								</Group>

								<Group position="right" spacing={4} mt="sm">
									<ActionIcon title="Copy image URL" onClick={() => copyUrl(image.imageUrl)}>
										<Copy size={18} />
									</ActionIcon>
									<ActionIcon title="Edit tags" onClick={() => setEditing({ ...image, tags: image.tags || [] })}>
										<Edit size={18} />
									</ActionIcon>
									<ActionIcon title="Delete" color="red" onClick={() => confirmDelete(image)}>
										<Trash size={18} />
									</ActionIcon>
								</Group>
							</Card>
						))}
					</SimpleGrid>

				</Container>

				<Modal opened={addOpened} onClose={() => setAddOpened(false)} title="Add Image" centered>
					<ImageLoader
						imageUrl={newImage.imageUrl}
						updateCoverImage = {(url) => setNewImage({ ...newImage, imageUrl: url })}
					/>

					<span className="tag-label">Tags</span>
					<TagsInput
						className="tag-input"
						value={newImage.tags}
						onChange={(tags) => setNewImage({ ...newImage, tags })}
						name="Tags"
					/>

					<Group position="right" mt="lg">
						<Button variant="default" onClick={() => setAddOpened(false)}>Cancel</Button>
						<Button onClick={add} disabled={!newImage.imageUrl}>Save</Button>
					</Group>
				</Modal>

				<Modal opened={!!editing} onClose={() => setEditing(null)} title="Edit Tags" centered>
					{editing &&
						<>
							<span className="tag-label">Tags</span>
							<TagsInput
								className="tag-input"
								value={editing.tags}
								onChange={(tags) => setEditing({ ...editing, tags })}
								name="Tags"
							/>

							<Group position="right" mt="lg">
								<Button variant="default" onClick={() => setEditing(null)}>Cancel</Button>
								<Button onClick={saveTags}>Save</Button>
							</Group>
						</>
					}
				</Modal>
    		</Layer>
    	</>
    );
}
export default Gallery;
