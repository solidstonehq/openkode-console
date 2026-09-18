import { Button, Text } from '@mantine/core';
import { openConfirmModal } from '@mantine/modals';

function DeleteButton({onSuccess, onCancel, header, disabled = false}) {
	const openDeleteModal = () => {
		
		openConfirmModal({
			title: `Delete ${header}`,
			centered: true,
			children: (
				<Text size="sm">
					Are you sure you want to delete?
				</Text>
			),
			labels: { confirm: 'Delete', cancel: "No don't delete it" },
			confirmProps: { color: 'red' },
			onCancel: () => { onCancel() },
			onConfirm: () => { onSuccess() },
		});
	}
	return <Button size="xs" onClick={openDeleteModal} disabled={disabled} color="red">Delete</Button>;
}

export default DeleteButton;