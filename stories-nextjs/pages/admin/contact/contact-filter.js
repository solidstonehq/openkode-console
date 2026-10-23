import { useState } from 'react';
import { Modal, Button, TextInput } from '@mantine/core';

const ContactFilter = ({onFilter, onClearFilter}) => {

    const [opened, setOpened] = useState(false);
    const [filter, setFilter] = useState({});

    const updateValue = (field, value) => {
        setFilter({
            ...filter,
            [field] : value
        });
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
            title="Contact Filter"
          >

                <TextInput
                    placeholder="name"
                    label="Name"
                    value={filter.name || ''}
                    onChange={(event) => updateValue('name', event.currentTarget.value)}
                />

                <TextInput
                    placeholder="email"
                    label="Email"
                    value={filter.email || ''}
                    onChange={(event) => updateValue('email', event.currentTarget.value)}
                />

                <TextInput
                    placeholder="company"
                    label="Company"
                    value={filter.company || ''}
                    onChange={(event) => updateValue('company', event.currentTarget.value)}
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
                        paddingRight: '20',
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
export default ContactFilter;
