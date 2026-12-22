--- 
title: byok_credentials
hide_title: false
hide_table_of_contents: false
keywords:
  - byok_credentials
  - ai_gateway
  - vercel
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the byok_credentials resource in the vercel ai_gateway service using SQL"
custom_edit_url: null
image: /img/stackql-vercel-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>byok_credentials</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="byok_credentials" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="vercel.ai_gateway.byok_credentials" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="get"
    values={[
        { label: 'get', value: 'get' },
        { label: 'list', value: 'list' }
    ]}
>
<TabItem value="get">

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="credential_id" /></td>
    <td><code>string</code></td>
    <td> (wire: credentialId)</td>
</tr>
<tr>
    <td><CopyableCode code="owner_id" /></td>
    <td><code>string</code></td>
    <td> (wire: ownerId)</td>
</tr>
<tr>
    <td><CopyableCode code="active" /></td>
    <td><code>boolean</code></td>
    <td> (false, true)</td>
</tr>
<tr>
    <td><CopyableCode code="created_at" /></td>
    <td><code>number</code></td>
    <td> (wire: createdAt)</td>
</tr>
<tr>
    <td><CopyableCode code="last_four_chars" /></td>
    <td><code>string</code></td>
    <td> (wire: lastFourChars)</td>
</tr>
<tr>
    <td><CopyableCode code="provider_slug" /></td>
    <td><code>string</code></td>
    <td> (wire: providerSlug)</td>
</tr>
<tr>
    <td><CopyableCode code="rotated_at" /></td>
    <td><code>number</code></td>
    <td> (wire: rotatedAt)</td>
</tr>
<tr>
    <td><CopyableCode code="updated_at" /></td>
    <td><code>number</code></td>
    <td> (wire: updatedAt)</td>
</tr>
<tr>
    <td><CopyableCode code="zero_data_retention" /></td>
    <td><code>boolean</code></td>
    <td> (false, true) (wire: zeroDataRetention)</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="list">

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="credential_id" /></td>
    <td><code>string</code></td>
    <td> (wire: credentialId)</td>
</tr>
<tr>
    <td><CopyableCode code="owner_id" /></td>
    <td><code>string</code></td>
    <td> (wire: ownerId)</td>
</tr>
<tr>
    <td><CopyableCode code="active" /></td>
    <td><code>boolean</code></td>
    <td> (false, true)</td>
</tr>
<tr>
    <td><CopyableCode code="created_at" /></td>
    <td><code>number</code></td>
    <td> (wire: createdAt)</td>
</tr>
<tr>
    <td><CopyableCode code="credential" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="deleted" /></td>
    <td><code>boolean</code></td>
    <td> (false, true)</td>
</tr>
<tr>
    <td><CopyableCode code="last_four_chars" /></td>
    <td><code>string</code></td>
    <td> (wire: lastFourChars)</td>
</tr>
<tr>
    <td><CopyableCode code="model_mappings" /></td>
    <td><code>array</code></td>
    <td> (wire: modelMappings)</td>
</tr>
<tr>
    <td><CopyableCode code="provider_slug" /></td>
    <td><code>string</code></td>
    <td> (wire: providerSlug)</td>
</tr>
<tr>
    <td><CopyableCode code="rotated_at" /></td>
    <td><code>number</code></td>
    <td> (wire: rotatedAt)</td>
</tr>
<tr>
    <td><CopyableCode code="updated_at" /></td>
    <td><code>number</code></td>
    <td> (wire: updatedAt)</td>
</tr>
<tr>
    <td><CopyableCode code="zero_data_retention" /></td>
    <td><code>boolean</code></td>
    <td> (false, true) (wire: zeroDataRetention)</td>
</tr>
</tbody>
</table>
</TabItem>
</Tabs>

## Methods

The following methods are available for this resource:

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Accessible by</th>
    <th>Required Params</th>
    <th>Optional Params</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><a href="#get"><CopyableCode code="get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-credential_id"><code>credential_id</code></a></td>
    <td><a href="#parameter-owner_id"><code>owner_id</code></a>, <a href="#parameter-team_id"><code>team_id</code></a>, <a href="#parameter-slug"><code>slug</code></a></td>
    <td>Get a BYOK credential by ID. The credential value is never returned.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td></td>
    <td><a href="#parameter-owner_id"><code>owner_id</code></a>, <a href="#parameter-provider_slug"><code>provider_slug</code></a>, <a href="#parameter-include_deleted"><code>include_deleted</code></a>, <a href="#parameter-decrypt"><code>decrypt</code></a>, <a href="#parameter-include_model_mappings"><code>include_model_mappings</code></a>, <a href="#parameter-team_id"><code>team_id</code></a>, <a href="#parameter-slug"><code>slug</code></a></td>
    <td>List BYOK credentials for an owner, optionally filtered by provider</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-provider_slug"><code>provider_slug</code></a>, <a href="#parameter-name"><code>name</code></a>, <a href="#parameter-credential"><code>credential</code></a></td>
    <td><a href="#parameter-team_id"><code>team_id</code></a>, <a href="#parameter-slug"><code>slug</code></a></td>
    <td>Create a new BYOK credential</td>
</tr>
<tr>
    <td><a href="#update"><CopyableCode code="update" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-credential_id"><code>credential_id</code></a></td>
    <td><a href="#parameter-owner_id"><code>owner_id</code></a>, <a href="#parameter-team_id"><code>team_id</code></a>, <a href="#parameter-slug"><code>slug</code></a></td>
    <td>Update a BYOK credential. Send `credential` to replace the key value in place, which keeps the credential ID, settings and model mappings.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-credential_id"><code>credential_id</code></a></td>
    <td><a href="#parameter-owner_id"><code>owner_id</code></a>, <a href="#parameter-user_id"><code>user_id</code></a>, <a href="#parameter-team_id"><code>team_id</code></a>, <a href="#parameter-slug"><code>slug</code></a></td>
    <td>Delete a BYOK credential (soft delete) and its model mappings</td>
</tr>
</tbody>
</table>

## Parameters

Parameters can be passed in the `WHERE` clause of a query. Check the [Methods](#methods) section to see which parameters are required or optional for each operation.

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr id="parameter-credential_id">
    <td><CopyableCode code="credential_id" /></td>
    <td><code>string</code></td>
    <td>The unique ID of the credential to delete</td>
</tr>
<tr id="parameter-decrypt">
    <td><CopyableCode code="decrypt" /></td>
    <td><code>string</code></td>
    <td>Not supported. Credential values are never returned.</td>
</tr>
<tr id="parameter-include_deleted">
    <td><CopyableCode code="include_deleted" /></td>
    <td><code>string</code></td>
    <td>Whether to include soft-deleted credentials. Only those on the first page of the read are returned, so the set can be partial. (wire: includeDeleted)</td>
</tr>
<tr id="parameter-include_model_mappings">
    <td><CopyableCode code="include_model_mappings" /></td>
    <td><code>string</code></td>
    <td>Whether to include model mappings for each credential in the response (wire: includeModelMappings)</td>
</tr>
<tr id="parameter-owner_id">
    <td><CopyableCode code="owner_id" /></td>
    <td><code>string</code></td>
    <td> (wire: ownerId)</td>
</tr>
<tr id="parameter-provider_slug">
    <td><CopyableCode code="provider_slug" /></td>
    <td><code>string</code></td>
    <td>Optional provider slug to filter credentials by (wire: providerSlug)</td>
</tr>
<tr id="parameter-slug">
    <td><CopyableCode code="slug" /></td>
    <td><code>string</code></td>
    <td>The Team slug to perform the request on behalf of.</td>
</tr>
<tr id="parameter-team_id">
    <td><CopyableCode code="team_id" /></td>
    <td><code>string</code></td>
    <td>The Team identifier to perform the request on behalf of. (wire: teamId)</td>
</tr>
<tr id="parameter-user_id">
    <td><CopyableCode code="user_id" /></td>
    <td><code>string</code></td>
    <td>The ID of the user performing this action, used for Activity-log attribution. (wire: userId)</td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="get"
    values={[
        { label: 'get', value: 'get' },
        { label: 'list', value: 'list' }
    ]}
>
<TabItem value="get">

Get a BYOK credential by ID. The credential value is never returned.

```sql
SELECT
name,
credential_id,
owner_id,
active,
created_at,
last_four_chars,
provider_slug,
rotated_at,
updated_at,
zero_data_retention
FROM vercel.ai_gateway.byok_credentials
WHERE credential_id = '{{ credential_id }}' -- required
AND owner_id = '{{ owner_id }}'
AND team_id = '{{ team_id }}'
AND slug = '{{ slug }}'
;
```
</TabItem>
<TabItem value="list">

List BYOK credentials for an owner, optionally filtered by provider

```sql
SELECT
name,
credential_id,
owner_id,
active,
created_at,
credential,
deleted,
last_four_chars,
model_mappings,
provider_slug,
rotated_at,
updated_at,
zero_data_retention
FROM vercel.ai_gateway.byok_credentials
WHERE owner_id = '{{ owner_id }}'
AND provider_slug = '{{ provider_slug }}'
AND include_deleted = '{{ include_deleted }}'
AND decrypt = '{{ decrypt }}'
AND include_model_mappings = '{{ include_model_mappings }}'
AND team_id = '{{ team_id }}'
AND slug = '{{ slug }}'
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="create"
    values={[
        { label: 'create', value: 'create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="create">

Create a new BYOK credential

```sql
INSERT INTO vercel.ai_gateway.byok_credentials (
owner_id,
provider_slug,
name,
active,
zero_data_retention,
user_id,
mappings,
team_id,
slug
)
SELECT 
'{{ owner_id }}',
'{{ provider_slug }}' /* required */,
'{{ name }}' /* required */,
{{ active }},
{{ zero_data_retention }},
'{{ user_id }}',
'{{ mappings }}',
'{{ team_id }}',
'{{ slug }}'
RETURNING
name,
credential_id,
owner_id,
active,
created_at,
last_four_chars,
provider_slug,
rotated_at,
updated_at,
zero_data_retention
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: byok_credentials
  props:
    - name: owner_id
      value: "{{ owner_id }}"
      description: |
        The owner ID for this credential. Ignored for customer tokens, which always create in their own team.
    - name: provider_slug
      value: "{{ provider_slug }}"
      description: |
        The provider slug this credential is for (e.g., "openai", "anthropic")
    - name: name
      value: "{{ name }}"
      description: |
        The developer-entered name for this credential
    - name: active
      value: {{ active }}
      description: |
        Whether the credential is active and can be used
      default: true
    - name: zero_data_retention
      value: {{ zero_data_retention }}
      description: |
        Whether the customer attested this external credential has a zero data retention policy
      default: false
    - name: user_id
      value: "{{ user_id }}"
      description: |
        The ID of the user performing this action, used for Activity-log attribution.
    - name: mappings
      description: |
        Model mappings to create atomically with the credential (e.g. Azure deployments). One DynamoDB transaction holds the credential plus all mappings, so at most 99 mappings fit.
      value:
        - gatewayModelSlug: "{{ gatewayModelSlug }}"
          customModelId: "{{ customModelId }}"
    - name: team_id
      value: "{{ team_id }}"
      description: The Team identifier to perform the request on behalf of.
      description: The Team identifier to perform the request on behalf of.
    - name: slug
      value: "{{ slug }}"
      description: The Team slug to perform the request on behalf of.
      description: The Team slug to perform the request on behalf of.
`}</CodeBlock>

</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="update"
    values={[
        { label: 'update', value: 'update' }
    ]}
>
<TabItem value="update">

Update a BYOK credential. Send `credential` to replace the key value in place, which keeps the credential ID, settings and model mappings.

```sql
UPDATE vercel.ai_gateway.byok_credentials
SET 
name = '{{ name }}',
active = {{ active }},
zero_data_retention = {{ zero_data_retention }},
user_id = '{{ user_id }}'
WHERE 
credential_id = '{{ credential_id }}' --required
AND owner_id = '{{ owner_id}}'
AND team_id = '{{ team_id}}'
AND slug = '{{ slug}}'
RETURNING
name,
credential_id,
owner_id,
active,
created_at,
last_four_chars,
provider_slug,
rotated_at,
updated_at,
zero_data_retention;
```
</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="delete"
    values={[
        { label: 'delete', value: 'delete' }
    ]}
>
<TabItem value="delete">

Delete a BYOK credential (soft delete) and its model mappings

```sql
DELETE FROM vercel.ai_gateway.byok_credentials
WHERE credential_id = '{{ credential_id }}' --required
AND owner_id = '{{ owner_id }}'
AND user_id = '{{ user_id }}'
AND team_id = '{{ team_id }}'
AND slug = '{{ slug }}'
;
```
</TabItem>
</Tabs>
