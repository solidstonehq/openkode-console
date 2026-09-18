import { useEffect, useState } from "react";
import Layer from "../../../components/common/layer";
import { Badge, Button, Container, Group, Select, SegmentedControl, Table, Text, TextInput } from '@mantine/core';
import { getRepoUrls } from "../../../services/admin";
import { useRouter } from 'next/router';
import moment from 'moment';

const STATUS_OPTIONS = [
    { value: 'approved', label: 'Approved' },
    { value: 'processing', label: 'Processing' },
    { value: 'completed', label: 'Completed' },
    { value: 'error', label: 'Error' },
];

const FILTER_FIELDS = [
    { label: 'Status', value: 'status' },
    { label: 'URL', value: 'url' },
    { label: 'Tag', value: 'tag' },
];

const STATUS_COLOR = { approved: 'green', completed: 'teal', error: 'red', processing: 'yellow' };

function RepoUrlList() {
    const router = useRouter();
    const [repoUrls, setRepoUrls] = useState([]);
    const [filterField, setFilterField] = useState('status');
    const [filterValue, setFilterValue] = useState('');

    useEffect(() => {
        (async() => {
            const data = await getRepoUrls();
            setRepoUrls(data);
        })();
    }, []);

    const navigateTo = (repoUrl) => {
        router.push({ pathname: `/admin/repo-url/${repoUrl ? repoUrl.id : 'create'}` });
    };

    const search = async() => {
        if (!filterValue) return;
        const data = await getRepoUrls({ [filterField]: filterValue });
        setRepoUrls(data);
    };

    const clear = async() => {
        setFilterValue('');
        const data = await getRepoUrls();
        setRepoUrls(data);
    };

    const handleFieldChange = (field) => {
        setFilterField(field);
        setFilterValue('');
    };

    return (
        <>
            <Layer>
                <Container style={{ margin: 30, marginLeft: 250 }}
                    sx={(theme) => ({ backgroundColor: theme.colors.gray[0] })}>

                    <div className="d-flex justify-content-between">
                        <div className="d-flex align-items-center">
                            <Text className="p-10" component="span" align="center"
                                variant="gradient" gradient={{ from: 'indigo', to: 'cyan', deg: 45 }}
                                size="xl" weight={700}
                                style={{ fontFamily: 'Greycliff CF, sans-serif' }}>
                                Repo URLs
                            </Text>
                        </div>
                        <div>
                            <Button onClick={() => navigateTo()}
                                styles={(theme) => ({
                                    root: {
                                        backgroundColor: '#00acee',
                                        '&:hover': { backgroundColor: theme.fn.darken('#00acee', 0.05) }
                                    }
                                })}>
                                Add Repo URL
                            </Button>
                        </div>
                    </div>

                    <div className="d-flex align-items-flex-end mb-20" style={{ gap: 12, marginBottom: 16 }}>
                        <SegmentedControl
                            data={FILTER_FIELDS}
                            value={filterField}
                            onChange={handleFieldChange}
                        />

                        {filterField === 'status' ? (
                            <Select
                                placeholder="Select status"
                                data={STATUS_OPTIONS}
                                value={filterValue}
                                onChange={setFilterValue}
                                style={{ width: 180 }}
                                clearable
                            />
                        ) : (
                            <TextInput
                                placeholder={filterField === 'url' ? 'https://github.com/...' : 'e.g. frontend'}
                                value={filterValue}
                                onChange={(e) => setFilterValue(e.currentTarget.value)}
                                style={{ width: 260 }}
                                onKeyDown={(e) => { if (e.key === 'Enter') search(); }}
                            />
                        )}

                        <Button onClick={search} disabled={!filterValue}>Search</Button>
                        <Button variant="outline" onClick={clear}>Clear</Button>
                    </div>

                    <div className="sidebar-widget widget-latest-posts mb-50 wow fadeInUp animated">
                        <div className="post-block-list post-module-2">
                            <Table>
                                <thead>
                                    <tr>
                                        <th>URL</th>
                                        <th>Tags</th>
                                        <th>Status</th>
                                        <th>Created</th>
                                        <th></th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {repoUrls.length === 0 &&
                                        <tr>
                                            <td colSpan={5}>
                                                <Text className="p-10" component="span" align="center"
                                                    variant="gradient" gradient={{ from: '#adb5bd', to: '#868e96', deg: 45 }}
                                                    size="xl" weight={700}
                                                    style={{ fontFamily: 'Greycliff CF, sans-serif' }}>
                                                    No repo URLs to display
                                                </Text>
                                            </td>
                                        </tr>
                                    }
                                    {repoUrls && repoUrls.map((repoUrl) => (
                                        <tr key={repoUrl.id}>
                                            <td>{repoUrl.url}</td>
                                            <td>
                                                <Group spacing={4}>
                                                    {repoUrl.tags && repoUrl.tags.map((tag) => (
                                                        <Badge key={tag} variant="outline" size="sm">{tag}</Badge>
                                                    ))}
                                                </Group>
                                            </td>
                                            <td>
                                                <Badge color={STATUS_COLOR[repoUrl.status] || 'gray'}>
                                                    {repoUrl.status}
                                                </Badge>
                                            </td>
                                            <td>{repoUrl.createdAt ? moment(repoUrl.createdAt).format('ll') : '-'}</td>
                                            <td>
                                                <a href="javascript:void(0);" onClick={() => navigateTo(repoUrl)}>
                                                    Edit
                                                </a>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </Table>
                        </div>
                    </div>
                </Container>
            </Layer>
        </>
    );
}

export default RepoUrlList;
