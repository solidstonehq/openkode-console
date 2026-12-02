import { useState } from "react";
import Layer from "../../../components/common/layer";
import Notify from "../../../components/notification/notify";
import { Button, Card, Container, Group, SimpleGrid, Text } from '@mantine/core';
import { openConfirmModal } from '@mantine/modals';
import { generateSitemapTask, reIndexTask } from "../../../services/admin";

const TASKS = [
	{
		key: 'generate-sitemap',
		title: 'Generate Sitemap',
		description: 'Generate sitemap for projects and article.',
		run: generateSitemapTask,
	},
	{
		key: 'reindex',
		title: 'Reindex',
		description: 'Rebuild the search index for projects and article.',
		run: reIndexTask,
	},
];

function Tasks() {
	const [running, setRunning] = useState({});

	const execute = async(task) => {
		setRunning((current) => ({ ...current, [task.key]: true }));
		try {
			await task.run();
			Notify('You did great', `${task.title} completed`);
		} catch (error) {
			Notify(error.response && error.response.data ? error.response.data.message : error.message, null, 6000, 'red', false);
		} finally {
			setRunning((current) => ({ ...current, [task.key]: false }));
		}
	};

	const confirmRun = (task) => {
		openConfirmModal({
			title: task.title,
			centered: true,
			children: <Text size="sm">Run this task on the server now?</Text>,
			labels: { confirm: 'Run', cancel: 'Cancel' },
			onConfirm: () => execute(task),
		});
	};

    return (
        <>
        	<Layer>
				<Container
					style={{ margin: 30, marginLeft: 250 }}
					sx={(theme) => ({
						backgroundColor: theme.colors.gray[0]
				})}>

					<div className="d-flex align-items-center mb-20">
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
							Tasks
						</Text>
					</div>

					<SimpleGrid cols={2} breakpoints={[{ maxWidth: 'sm', cols: 1 }]}>
						{TASKS.map((task) => (
							<Card key={task.key} shadow="sm" p="lg" withBorder>
								<Text weight={600}>{task.title}</Text>
								<Text size="sm" color="dimmed" mt="xs">{task.description}</Text>

								<Group position="right" mt="lg">
									<Button size="xs" loading={!!running[task.key]} onClick={() => confirmRun(task)}>
										Run
									</Button>
								</Group>
							</Card>
						))}
					</SimpleGrid>

				</Container>
    		</Layer>
    	</>
    );
}
export default Tasks;
