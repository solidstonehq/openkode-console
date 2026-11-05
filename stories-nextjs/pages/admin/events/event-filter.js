import { useEffect, useState } from 'react';
import { Modal, Button, TextInput, Select } from '@mantine/core';
import { getEventModes, getEventTypes, getPaymentModes, getStatus } from "../../../services/admin";

const EventFilter = ({onFilter, onClearFilter}) => {

    const [opened, setOpened] = useState(false);
    const [filter, setFilter] = useState({});

    const [records, setRecords] = useState({
		eventTypes: [],
		modes: [],
		paymentModes: [],
		status: [],
	});

    useEffect(() => {
		(async() => {

			const eventTypes = await getEventTypes();
			const modes = await getEventModes();
			const paymentModes = await getPaymentModes();
			const status = await getStatus();

			setRecords({
				eventTypes,
				modes,
				paymentModes,
				status
			});
		})();

	}, []);

    const updateValue = (field, value) => {
        const newFilter = {
            ...filter,
            [field] : value
        }

        setFilter(newFilter);
    }

    const filterResults = () => {
        onFilter(filter);
        setOpened(false);
    }

    const clearFilter = () => {
        onClearFilter();
        setFilter({});
        setOpened(false);
    }

    return (
        <>
          <Modal
            opened={opened}
            onClose={() => setOpened(false)}
            title="Event Filter"
          >

				<Select withinPortal
					label="Event Type"
					className={"mb-20"}
					placeholder="Event Type"
					clearable
					nothingFound="No options"
					value={filter.eventType || null}
					onChange={(value) => updateValue('eventType', value)}
					data={records.eventTypes}
				/>

				<Select withinPortal
					label="Mode"
					className={"mb-20"}
					placeholder="Mode"
					clearable
					nothingFound="No options"
					value={filter.mode || null}
					onChange={(value) => updateValue('mode', value)}
					data={records.modes}
				/>

				<Select withinPortal
					label="Payment Mode"
					className={"mb-20"}
					placeholder="Payment Mode"
					clearable
					nothingFound="No options"
					value={filter.paymentMode || null}
					onChange={(value) => updateValue('paymentMode', value)}
					data={records.paymentModes}
				/>

				<Select withinPortal
					label="Status"
					className={"mb-20"}
					placeholder="Status"
					clearable
					nothingFound="No options"
					value={filter.status || null}
					onChange={(value) => updateValue('status', value)}
					data={records.status}
				/>

                <TextInput
                    placeholder="country"
                    label="Country"
                    value={filter.country || ''}
                    onChange={(event) => updateValue('country', event.currentTarget.value)}
                />

                <TextInput
                    placeholder="city"
                    label="City"
                    value={filter.city || ''}
                    onChange={(event) => updateValue('city', event.currentTarget.value)}
                />

                <TextInput
                    className={"mb-20"}
                    placeholder="tag"
                    label="Tag"
                    value={filter.tags || ''}
                    onChange={(event) => updateValue('tags', event.currentTarget.value)}
                />

                <Button
                    size="xs"
                    className="mr-10"
                    onClick={() => { clearFilter(); }}
                >
					Clear Filter
				</Button>

                <Button
                    size="xs"
                    className="mr-10"
                    onClick={() => { filterResults(); }}
                >
					Filter
				</Button>

          </Modal>

            <Button onClick={() => setOpened(true)}
                    styles={(theme) => ({
                        root: {
                        marginRight: '10px',
                        backgroundColor: '#00acee',
                        '&:hover': {
                            backgroundColor: theme.fn.darken('#00acee', 0.05),
                        },
                    }
            })}>
                Filter
            </Button>

        </>
      );

}
export default EventFilter;
