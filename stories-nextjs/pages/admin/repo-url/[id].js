import { ActionIcon, Badge, Box, Button, Card, Grid, Group, Select, Tabs, Textarea, TextInput } from '@mantine/core';
import { useState, useEffect, useRef } from 'react';
import Layer from "../../../components/common/layer";
import Notify from "../../../components/notification/notify";
import { ChevronLeft, CirclePlus, X } from 'tabler-icons-react';
import { getRepoUrl, modifyRepoUrl, saveRepoUrl, saveRepoUrlsBulk, deleteRepoUrl } from "../../../services/admin";
import { useRouter } from 'next/router';

const STATUS_OPTIONS = [
    { value: 'approved', label: 'Approved' },
    { value: 'processing', label: 'Processing' },
    { value: 'completed', label: 'Completed' },
    { value: 'error', label: 'Error' },
];

function CreateRepoUrl() {
    const [repoUrl, setRepoUrl] = useState({ url: '', tags: [], status: 'approved' });
    const [repoUrlId, setRepoUrlId] = useState('');
    const [isFormValid, setIsFormValid] = useState(false);

    const [bulk, setBulk] = useState({ urls: '', tags: [], status: 'approved' });
    const [isBulkValid, setIsBulkValid] = useState(false);

    const tagInput = useRef(null);
    const bulkTagInput = useRef(null);
    const router = useRouter();

    useEffect(() => {
        (async() => {
            if (router.isReady) {
                let data;
                const { id } = router.query;
                if (id !== 'create') { data = await getRepoUrl(id); }
                const payload = {
                    ...data,
                    url: data ? data.url : '',
                    tags: data && data.tags ? data.tags : [],
                    status: data ? data.status : 'approved',
                };
                setRepoUrlId(data ? data.id : '');
                setRepoUrl(payload);
                validate(payload);
            }
        })();
    }, [router.isReady]);

    const updateValue = (field, value) => {
        const updated = {
            ...repoUrl,
            [field]: field === 'tags' ? [...repoUrl.tags, value] : value,
        };
        setRepoUrl(updated);
        validate(updated);
    };

    const validate = (data) => {
        setIsFormValid(!!data.url.trim() && !!data.status);
    };

    const updateBulk = (field, value) => {
        const updated = {
            ...bulk,
            [field]: field === 'tags' ? [...bulk.tags, value] : value,
        };
        setBulk(updated);
        validateBulk(updated);
    };

    const validateBulk = (data) => {
        const hasUrls = data.urls.split('\n').some(u => u.trim());
        setIsBulkValid(hasUrls && !!data.status);
    };

    const stripTrailingSlash = (url) => url.replace(/\/+$/, '');

    const saveData = async() => {
        try {
            const { id, createdAt, updatedAt, ...payload } = repoUrl;
            payload.url = stripTrailingSlash(payload.url);
            repoUrlId ? await modifyRepoUrl(payload, repoUrlId) : await saveRepoUrl(payload);
            Notify('You did great', 'Data was saved');
        } catch (error) {
            Notify(error.response.data.message, null, 6000, 'red', false);
        }
    };

    const saveBulkData = async() => {
        try {
            const urls = bulk.urls.split('\n').map(u => stripTrailingSlash(u.trim())).filter(Boolean);
            await saveRepoUrlsBulk({ urls, tags: bulk.tags, status: bulk.status });
            Notify('You did great', `${urls.length} repo URL(s) saved`);
            setBulk({ urls: '', tags: [], status: 'approved' });
            setIsBulkValid(false);
        } catch (error) {
            Notify(error.response.data.message, null, 6000, 'red', false);
        }
    };

    const deleteData = async() => {
        try {
            await deleteRepoUrl(repoUrlId);
            Notify('Deleted', 'Repo URL was deleted');
            router.push('/admin/repo-url');
        } catch (error) {
            Notify(error.response.data.message, null, 6000, 'red', false);
        }
    };

    const removeTag = (tag) => {
        const updated = { ...repoUrl, tags: repoUrl.tags.filter(t => t !== tag) };
        setRepoUrl(updated);
        validate(updated);
    };

    const removeBulkTag = (tag) => {
        const updated = { ...bulk, tags: bulk.tags.filter(t => t !== tag) };
        setBulk(updated);
        validateBulk(updated);
    };

    const removeButton = (tag, onRemove) => (
        <ActionIcon size="xs" color="blue" radius="xl" variant="transparent" onClick={() => onRemove(tag)}>
            <X size={10} />
        </ActionIcon>
    );

    const TagsInput = ({ tags, inputRef, onAdd, onRemove }) => (
        <>
            <div className="d-flex justify-content-between mb-20">
                <TextInput
                    label="Tags"
                    placeholder="Add a tag"
                    style={{ width: '96%' }}
                    ref={inputRef}
                    onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                            e.preventDefault();
                            if (inputRef.current.value.trim()) {
                                onAdd(inputRef.current.value.trim());
                                inputRef.current.value = '';
                            }
                        }
                    }}
                />
                <ActionIcon
                    variant="default"
                    color="blue"
                    style={{ marginTop: '3%' }}
                    onClick={() => {
                        if (inputRef.current.value.trim()) {
                            onAdd(inputRef.current.value.trim());
                            inputRef.current.value = '';
                        }
                    }}
                >
                    <CirclePlus size={40} />
                </ActionIcon>
            </div>
            <Group>
                {tags && tags.map((tag) => (
                    <Badge key={tag} variant="outline" sx={{ paddingRight: 3 }} rightSection={removeButton(tag, onRemove)}>
                        {tag}
                    </Badge>
                ))}
            </Group>
        </>
    );

    return (
        <Layer>
            <div className="d-flex justify-content-between p-10">
                <div className="pointer" onClick={() => router.push('/admin/repo-url')}>
                    <ChevronLeft className="text-muted" size={18} /> <span className="text-muted">Repo URLs</span>
                </div>
            </div>

            <Grid grow>
                <Grid.Col span={2}></Grid.Col>
                <Grid.Col span={8}>
                    <Box>
                        <Card shadow="sm" p="lg">
                            <Tabs defaultValue={repoUrlId ? 'single' : 'single'}>
                                {!repoUrlId &&
                                    <Tabs.List mb="md">
                                        <Tabs.Tab value="single">Single</Tabs.Tab>
                                        <Tabs.Tab value="bulk">Bulk Add</Tabs.Tab>
                                    </Tabs.List>
                                }

                                <Tabs.Panel value="single">
                                    <form>
                                        <TextInput
                                            className="mb-20"
                                            label="URL"
                                            placeholder="https://github.com/org/repo"
                                            value={repoUrl.url}
                                            onChange={(e) => updateValue('url', e.currentTarget.value)}
                                        />
                                        <Select withinPortal
                                            className="mb-20"
                                            label="Status"
                                            placeholder="Select status"
                                            data={STATUS_OPTIONS}
                                            value={repoUrl.status}
                                            onChange={(val) => updateValue('status', val)}
                                        />
                                        <TagsInput
                                            tags={repoUrl.tags}
                                            inputRef={tagInput}
                                            onAdd={(val) => updateValue('tags', val)}
                                            onRemove={removeTag}
                                        />
                                        <div className="d-flex justify-content-end mt-20">
                                            {repoUrlId &&
                                                <Button size="xs" className="mr-10" color="red" variant="outline" onClick={deleteData}>
                                                    Delete
                                                </Button>
                                            }
                                            <Button size="xs" disabled={!isFormValid} onClick={saveData}>
                                                Save
                                            </Button>
                                        </div>
                                    </form>
                                </Tabs.Panel>

                                <Tabs.Panel value="bulk">
                                    <form>
                                        <Textarea
                                            className="mb-20"
                                            label="URLs"
                                            placeholder={"https://github.com/org/repo1\nhttps://github.com/org/repo2"}
                                            description="One URL per line"
                                            minRows={6}
                                            value={bulk.urls}
                                            onChange={(e) => {
                                                const updated = { ...bulk, urls: e.currentTarget.value };
                                                setBulk(updated);
                                                validateBulk(updated);
                                            }}
                                        />
                                        <Select withinPortal
                                            className="mb-20"
                                            label="Status"
                                            placeholder="Select status"
                                            data={STATUS_OPTIONS}
                                            value={bulk.status}
                                            onChange={(val) => updateBulk('status', val)}
                                        />
                                        <TagsInput
                                            tags={bulk.tags}
                                            inputRef={bulkTagInput}
                                            onAdd={(val) => updateBulk('tags', val)}
                                            onRemove={removeBulkTag}
                                        />
                                        <div className="d-flex justify-content-end mt-20">
                                            <Button size="xs" disabled={!isBulkValid} onClick={saveBulkData}>
                                                Save All
                                            </Button>
                                        </div>
                                    </form>
                                </Tabs.Panel>
                            </Tabs>
                        </Card>
                    </Box>
                </Grid.Col>
                <Grid.Col span={2}></Grid.Col>
            </Grid>
        </Layer>
    );
}

export default CreateRepoUrl;
