import { useEffect, useState } from 'react';
import { Modal, Button, TextInput, Select, Group } from '@mantine/core';
import { getAuthorOptions, getCategories, getStatus } from "../../../services/admin";

const ArticleFilter = ({onFilter, onClearFilter}) => {

    const [opened, setOpened] = useState(false);
    const [filter, setFilter] = useState({});

    const [records, setRecords] = useState({
		authors: [],
		categories: [],
		status: [],
	});

    useEffect(() => {
		(async() => {

			const authors = await getAuthorOptions();
			const categories = await getCategories();
			const status = await getStatus();
			
			const recordData = {
				...records,
				status,
				authors,
				categories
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
            title="Article Filter"
          >
            
                <TextInput
                    placeholder="title"
                    label="Title"
                    value={filter.title}
                    onChange={(event) => updateValue('title', event.currentTarget.value)}
                />

                <Select withinPortal
					label="Author"
					className={"mb-20"}
					placeholder="Author"
					searchable
					nothingFound="No options"
					value={filter.author}
					onChange={(event) => updateValue('author', event)}
					data={records.authors}
				/>
			
				<Select withinPortal
					label="Category"
					className={"mb-20"}
					placeholder="Category"
					searchable
					nothingFound="No options"
					value={filter.category}
					onChange={(event) => updateValue('category', event)}
					data={records.categories}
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
export default ArticleFilter;