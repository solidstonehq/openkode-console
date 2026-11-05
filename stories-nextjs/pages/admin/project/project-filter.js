import { useEffect, useState } from 'react';
import { Modal, Button, TextInput, Select, Group } from '@mantine/core';
import { getAllAuthors, getCategories, getStatus } from "../../../services/admin";

const ProjectFilter = ({onFilter, onClearFilter}) => {

    const [opened, setOpened] = useState(false);
    const [filter, setFilter] = useState({});

    const [records, setRecords] = useState({
		status: [],
	});

    useEffect(() => {
		(async() => {

            const status = await getStatus();
			
			const recordData = {
				...records,
				status,
			} 

			setRecords(recordData);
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
            title="Project Filter"
          >
            
                <TextInput
                    placeholder="slug"
                    label="Slug"
                    value={filter.slug}
                    onChange={(event) => updateValue('slug', event.currentTarget.value)}
                />

                <TextInput
                    placeholder="title"
                    label="Title"
                    value={filter.title}
                    onChange={(event) => updateValue('title', event.currentTarget.value)}
                />
                
                <TextInput
                    placeholder="url"
                    label="URL"
                    value={filter.url}
                    onChange={(event) => updateValue('url', event.currentTarget.value)}
                />

                <TextInput
                    placeholder="tag"
                    label="Tag"
                    value={filter.tags}
                    onChange={(event) => updateValue('tags', event.currentTarget.value)}
                />

				<Select withinPortal
					label="Status"
					className={"mb-20"}
					placeholder="Status"
					searchable
					nothingFound="No options"
					value={filter.status}
					onChange={(event) => updateValue('status', event)}
					data={records.status}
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
export default ProjectFilter;