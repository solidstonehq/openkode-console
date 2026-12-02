import { useEffect, useState } from "react";
import Layer from "../../../components/common/layer";
import { Badge, Button, Container, Table, Text, TextInput } from '@mantine/core';
import { ChevronLeft, ChevronRight } from 'tabler-icons-react';
import { getLicenses } from "../../../services/admin";
import { useRouter } from 'next/router';

function LicenseList() {
    const router = useRouter();
    const [licenses, setLicenses] = useState([]);
    const [name, setName] = useState('');
    const [appliedFilter, setAppliedFilter] = useState({});
    const [skip, setSkip] = useState(0);
    const limit = 20;
    const [nextBatchAvail, setNextBatchAvail] = useState(false);

    const load = async(from, filter) => {
        const data = await getLicenses(from, limit, filter);
        setLicenses(data.items || []);
        setNextBatchAvail(!!data.nextBatchAvailable);
    };

    useEffect(() => {
        load(0, {});
    }, []);

    const increment = async() => {
        setSkip(skip + limit);
        await load(skip + limit, appliedFilter);
    };

    const decrement = async() => {
        setSkip(skip - limit);
        await load(skip - limit, appliedFilter);
    };

    const search = async() => {
        const filter = name.trim() ? { name: name.trim() } : {};
        setAppliedFilter(filter);
        setSkip(0);
        await load(0, filter);
    };

    const clear = async() => {
        setName('');
        setAppliedFilter({});
        setSkip(0);
        await load(0, {});
    };

    const navigateTo = (license) => {
        router.push({ pathname: `/admin/license/${license ? license.id : 'create'}` });
    };

    return (
        <>
            <Layer>
                <Container style={{ margin: 30, marginLeft: 250 }}
                    sx={(theme) => ({ backgroundColor: theme.colors.gray[0] })}>

                    <div className="d-flex justify-content-between">
                        <div className="d-flex align-items-center">
                            <Button disabled={skip === 0} variant="outline" onClick={decrement} leftIcon={<ChevronLeft size={14} />}>
                                Previous
                            </Button>
                        </div>
                        <div>
                            <Button disabled={!nextBatchAvail} variant="outline" onClick={increment} rightIcon={<ChevronRight size={14} />}>
                                Next
                            </Button>
                        </div>
                    </div>
                    <br></br>

                    <div className="d-flex justify-content-between">
                        <div className="d-flex align-items-center">
                            <Text className="p-10" component="span" align="center"
                                variant="gradient" gradient={{ from: 'indigo', to: 'cyan', deg: 45 }}
                                size="xl" weight={700}
                                style={{ fontFamily: 'Greycliff CF, sans-serif' }}>
                                Licenses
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
                                Add License
                            </Button>
                        </div>
                    </div>

                    <div className="d-flex align-items-flex-end mb-20" style={{ gap: 12, marginBottom: 16 }}>
                        <TextInput
                            placeholder="Search by name"
                            value={name}
                            onChange={(e) => setName(e.currentTarget.value)}
                            style={{ width: 260 }}
                            onKeyDown={(e) => { if (e.key === 'Enter') search(); }}
                        />
                        <Button onClick={search} disabled={!name.trim()}>Search</Button>
                        <Button variant="outline" onClick={clear}>Clear</Button>
                    </div>

                    <div className="sidebar-widget widget-latest-posts mb-50 wow fadeInUp animated">
                        <div className="post-block-list post-module-2">
                            <Table>
                                <thead>
                                    <tr>
                                        <th>Name</th>
                                        <th>Short Name</th>
                                        <th>OSI Approved</th>
                                        <th></th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {licenses.length === 0 &&
                                        <tr>
                                            <td colSpan={4}>
                                                <Text className="p-10" component="span" align="center"
                                                    variant="gradient" gradient={{ from: '#adb5bd', to: '#868e96', deg: 45 }}
                                                    size="xl" weight={700}
                                                    style={{ fontFamily: 'Greycliff CF, sans-serif' }}>
                                                    No licenses to display
                                                </Text>
                                            </td>
                                        </tr>
                                    }
                                    {licenses.map((license) => (
                                        <tr key={license.id}>
                                            <td>{license.name}</td>
                                            <td>{license.shortName}</td>
                                            <td>
                                                <Badge color={license.osiApproved ? 'green' : 'gray'}>
                                                    {license.osiApproved ? 'Yes' : 'No'}
                                                </Badge>
                                            </td>
                                            <td>
                                                <a href="javascript:void(0);" onClick={() => navigateTo(license)}>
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

export default LicenseList;
