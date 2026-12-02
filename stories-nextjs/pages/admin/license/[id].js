import { Box, Button, Card, Grid, Switch, TextInput } from '@mantine/core';
import { useState, useEffect } from 'react';
import Layer from "../../../components/common/layer";
import Notify from "../../../components/notification/notify";
import DeleteButton from "../../../components/common/DeleteButton";
import { ChevronLeft } from 'tabler-icons-react';
import { deleteLicense, getLicense, modifyLicense, saveLicense } from "../../../services/admin";
import { useRouter } from 'next/router';
import { cleanSlug, slugify } from "../../../services/utils";

function CreateLicense() {
    const [license, setLicense] = useState({
        slug: '',
        shortName: '',
        name: '',
        webReference: '',
        jsonReference: '',
        osiApproved: false,
        fsfLibre: false,
        deprecated: false,
        spdxLicense: false,
    });
    const [licenseId, setLicenseId] = useState('');
    const [isFormValid, setIsFormValid] = useState(false);
    // Existing licenses keep their slug; new ones follow the short name until the slug is edited by hand.
    const [slugEdited, setSlugEdited] = useState(false);
    const router = useRouter();

    useEffect(() => {
        (async() => {
            if (router.isReady) {
                let data;
                const { id } = router.query;
                if (id !== 'create') { data = await getLicense(id); }

                const payload = {
                    ...data,
                    slug: data && data.slug ? data.slug : '',
                    shortName: data && data.shortName ? data.shortName : '',
                    name: data && data.name ? data.name : '',
                    webReference: data && data.webReference ? data.webReference : '',
                    jsonReference: data && data.jsonReference ? data.jsonReference : '',
                    osiApproved: data ? !!data.osiApproved : false,
                    fsfLibre: data ? !!data.fsfLibre : false,
                    deprecated: data ? !!data.deprecated : false,
                    spdxLicense: data ? !!data.spdxLicense : false,
                };
                setLicenseId(data ? data.id : '');
                setSlugEdited(!!data);
                setLicense(payload);
                validate(payload);
            }
        })();
    }, [router.isReady]);

    const validate = (data) => {
        setIsFormValid(!!data.name.trim() && !!data.shortName.trim() && !!data.slug.trim());
    };

    const updateValues = (changes) => {
        const updated = { ...license, ...changes };
        setLicense(updated);
        validate(updated);
    };

    const updateValue = (field, value) => updateValues({ [field]: value });

    const updateShortName = (shortName) => {
        updateValues(slugEdited ? { shortName } : { shortName, slug: slugify(shortName) });
    };

    const updateSlug = (value) => {
        const slug = cleanSlug(value);
        setSlugEdited(slug !== '');
        updateValue('slug', slug);
    };

    const saveData = async() => {
        try {
            if (licenseId) {
                await modifyLicense(license, licenseId);
            } else {
                await saveLicense(license);
                router.push('/admin/license');
            }
            Notify('You did great', 'Data was saved');
        } catch (error) {
            Notify(error.response ? error.response.data.message : error.message, null, 6000, 'red', false);
        }
    };

    const remove = async() => {
        try {
            await deleteLicense(licenseId);
            Notify('Deleted', 'License was deleted');
            router.push('/admin/license');
        } catch (error) {
            Notify(error.response ? error.response.data.message : error.message, null, 6000, 'red', false);
        }
    };

    return (
        <Layer>
            <div className="d-flex justify-content-between p-10">
                <div className="pointer" onClick={() => router.push('/admin/license')}>
                    <ChevronLeft className="text-muted" size={18} /> <span className="text-muted">Licenses</span>
                </div>
                <div>
                    <Button size="xs" className="mr-10" disabled={!isFormValid} onClick={saveData}>
                        Save
                    </Button>
                    {licenseId &&
                        <DeleteButton onSuccess={() => remove()} onCancel={() => {}} header={'License'} />
                    }
                </div>
            </div>

            <Grid grow>
                <Grid.Col span={2}></Grid.Col>
                <Grid.Col span={8}>
                    <Box>
                        <Card shadow="sm" p="lg">
                            <form>
                                <TextInput
                                    className="mb-20"
                                    label="Name"
                                    placeholder="Zope Public License 2.0"
                                    value={license.name}
                                    onChange={(e) => updateValue('name', e.currentTarget.value)}
                                />

                                <Grid>
                                    <Grid.Col span={12} md={6}>
                                        <TextInput
                                            label="Short Name"
                                            placeholder="ZPL-2.0"
                                            value={license.shortName}
                                            onChange={(e) => updateShortName(e.currentTarget.value)}
                                        />
                                    </Grid.Col>

                                    <Grid.Col span={12} md={6}>
                                        <TextInput
                                            label="Slug"
                                            placeholder="slug-is-generated-from-the-short-name"
                                            value={license.slug}
                                            onChange={(e) => updateSlug(e.currentTarget.value)}
                                            onBlur={() => updateValue('slug', slugify(license.slug))}
                                        />
                                    </Grid.Col>

                                    <Grid.Col span={12} md={6}>
                                        <TextInput
                                            label="Web Reference"
                                            placeholder="https://spdx.org/licenses/ZPL-2.0.html"
                                            value={license.webReference}
                                            onChange={(e) => updateValue('webReference', e.currentTarget.value)}
                                        />
                                    </Grid.Col>

                                    <Grid.Col span={12} md={6}>
                                        <TextInput
                                            label="JSON Reference"
                                            placeholder="https://spdx.org/licenses/ZPL-2.0.json"
                                            value={license.jsonReference}
                                            onChange={(e) => updateValue('jsonReference', e.currentTarget.value)}
                                        />
                                    </Grid.Col>

                                    <Grid.Col span={6} md={3}>
                                        <Switch
                                            label="OSI approved"
                                            checked={license.osiApproved}
                                            onChange={(e) => updateValue('osiApproved', e.currentTarget.checked)}
                                        />
                                    </Grid.Col>

                                    <Grid.Col span={6} md={3}>
                                        <Switch
                                            label="FSF libre"
                                            checked={license.fsfLibre}
                                            onChange={(e) => updateValue('fsfLibre', e.currentTarget.checked)}
                                        />
                                    </Grid.Col>

                                    <Grid.Col span={6} md={3}>
                                        <Switch
                                            label="SPDX license"
                                            checked={license.spdxLicense}
                                            onChange={(e) => updateValue('spdxLicense', e.currentTarget.checked)}
                                        />
                                    </Grid.Col>

                                    <Grid.Col span={6} md={3}>
                                        <Switch
                                            label="Deprecated"
                                            checked={license.deprecated}
                                            onChange={(e) => updateValue('deprecated', e.currentTarget.checked)}
                                        />
                                    </Grid.Col>
                                </Grid>
                            </form>
                        </Card>
                    </Box>
                </Grid.Col>
                <Grid.Col span={2}></Grid.Col>
            </Grid>
        </Layer>
    );
}

export default CreateLicense;
