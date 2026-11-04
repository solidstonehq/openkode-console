import { useState } from 'react';
import { Modal, Button, TextInput } from '@mantine/core';

const ContentFilter = ({onFilter, onClearFilter}) => {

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
            title="Content Filter"
          >

                <TextInput
                    placeholder="slug"
                    label="Slug"
                    value={filter.slug || ''}
                    onChange={(event) => updateValue('slug', event.currentTarget.value)}
                />

                <TextInput
                    placeholder="title"
                    label="Title"
                    value={filter.title || ''}
                    onChange={(event) => updateValue('title', event.currentTarget.value)}
                />

                <TextInput
                    className={"mb-20"}
                    placeholder="url"
                    label="URL"
                    value={filter.url || ''}
                    onChange={(event) => updateValue('url', event.currentTarget.value)}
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
export default ContentFilter;
