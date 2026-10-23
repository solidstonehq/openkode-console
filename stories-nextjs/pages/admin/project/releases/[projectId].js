import { useEffect, useState } from "react";
import Layer from "../../../../components/common/layer";
import DeleteButton from "../../../../components/common/DeleteButton";
import Notify from "../../../../components/notification/notify";
import { Badge, Button, Container, Group, Modal, Switch, Table, Text, TextInput } from '@mantine/core';
import { ChevronLeft } from 'tabler-icons-react';
import { deleteProjectRelease, getProject, getProjectReleases, saveProjectRelease } from "../../../../services/admin";
import { useRouter } from 'next/router';
import moment from 'moment';

const emptyRelease = {
	name: '',
	version: '',
	downloadUrl: '',
	endOfLife: false,
	releaseDate: ''
};

function ProjectReleases() {
	const router = useRouter();
	const [project, setProject] = useState(null);
	const [releases, setReleases] = useState([]);
	const [release, setRelease] = useState(emptyRelease);
	const [opened, setOpened] = useState(false);
	const { projectId } = router.query;

	const loadReleases = async () => {
		const data = await getProjectReleases(projectId);
		setReleases(Array.isArray(data) ? data : (data && data.items) || []);
	};

	useEffect(() => {
		(async() => {
			if (!router.isReady) return;

			setProject(await getProject(projectId));
			await loadReleases();
		})();
	}, [router.isReady]);

	const updateValue = (field, value) => setRelease({ ...release, [field]: value });

	const openCreate = () => {
		setRelease(emptyRelease);
		setOpened(true);
	};

	const create = async() => {
		try {
			await saveProjectRelease(projectId, {
				...release,
				releaseDate: release.releaseDate ? new Date(release.releaseDate).toISOString() : null
			});
			setOpened(false);
			Notify('You did great', 'Release was created');
			await loadReleases();
		} catch (error) {
			Notify(error.response ? error.response.data.message : error.message, null, 6000, 'red', false);
		}
	};

	const remove = async(id) => {
		try {
			await deleteProjectRelease(projectId, id);
			Notify('You did great', 'Release Deleted');
			await loadReleases();
		} catch (error) {
			Notify(error.response ? error.response.data.message : error.message, null, 6000, 'red', false);
		}
	};

	return (
		<Layer>
			<div className="d-flex justify-content-between p-10">
				<div className = "pointer" onClick={() => router.push(`/admin/project/${projectId}`)}>
					<ChevronLeft className="text-muted" size={18} /> <span className="text-muted">Project</span>
				</div>
			</div>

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
							{project ? `${project.title} - Releases` : 'Releases'}
						</Text>
					</div>
					<div>
						<Button
							onClick = {openCreate}
							styles={(theme) => ({
								root: {
								backgroundColor: '#00acee',
								'&:hover': {
									backgroundColor: theme.fn.darken('#00acee', 0.05),
								},
							}
						})}>
							Add Release
						</Button>
					</div>
				</div>

				<div className="sidebar-widget widget-latest-posts mb-50 wow fadeInUp animated">
					<div className="post-block-list post-module-2">
						<Table>
							<thead>
								<tr>
									<th>Name</th>
									<th>Version</th>
									<th>Release Date</th>
									<th>Download</th>
									<th>Status</th>
									<th></th>
								</tr>
							</thead>
							<tbody>
								{releases.map((item) => (
									<tr key={item.id}>
										<td>{item.name}</td>
										<td>{item.version}</td>
										<td>{item.releaseDate ? moment(item.releaseDate).format('ll') : ''}</td>
										<td>
											{item.downloadUrl && <a href={item.downloadUrl} target="_blank" rel="noreferrer">Download</a>}
										</td>
										<td>
											{item.endOfLife && <Badge color="red">End of life</Badge>}
										</td>
										<td>
											<DeleteButton onSuccess={() => remove(item.id)} onCancel={() => {}} header={'Release'} />
										</td>
									</tr>
								))}
							</tbody>
						</Table>
						{releases.length === 0 &&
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
								No releases to display
							</Text>
						}
					</div>
				</div>
			</Container>

			<Modal opened={opened} onClose={() => setOpened(false)} title="Add Release" centered>
				<TextInput className={"mb-20"} label="Name" placeholder="Name" value={release.name} onChange={(event) => updateValue('name', event.currentTarget.value)} />

				<TextInput className={"mb-20"} label="Version" placeholder="1.0.0" value={release.version} onChange={(event) => updateValue('version', event.currentTarget.value)} />

				<TextInput className={"mb-20"} label="Download URL" placeholder="https://" value={release.downloadUrl} onChange={(event) => updateValue('downloadUrl', event.currentTarget.value)} />

				<TextInput className={"mb-20"} type="datetime-local" label="Release Date" value={release.releaseDate} onChange={(event) => updateValue('releaseDate', event.currentTarget.value)} />

				<Switch className={"mb-20"} label="End of life" checked={release.endOfLife} onChange={(event) => updateValue('endOfLife', event.currentTarget.checked)} />

				<Group position="right">
					<Button variant="default" onClick={() => setOpened(false)}>Cancel</Button>
					<Button onClick={create} disabled={!release.version.trim()}>Create</Button>
				</Group>
			</Modal>
		</Layer>
	);
}

export default ProjectReleases;
