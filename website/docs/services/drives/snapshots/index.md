--- 
title: snapshots
hide_title: false
hide_table_of_contents: false
keywords:
  - snapshots
  - drives
  - vercel
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the snapshots resource in the vercel drives service using SQL"
custom_edit_url: null
image: /img/stackql-vercel-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>snapshots</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="snapshots" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="vercel.drives.snapshots" /></td></tr>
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

This object contains information related to a Vercel Sandbox Drive Snapshot.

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
    <td><CopyableCode code="id" /></td>
    <td><code>string</code></td>
    <td>The unique drive snapshot ID. (example: drive_snap_abc123)</td>
</tr>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>The unique drive snapshot name within the drive. (example: backup)</td>
</tr>
<tr>
    <td><CopyableCode code="drive_id" /></td>
    <td><code>string</code></td>
    <td>The ID of the drive that this snapshot was created from. (wire: driveId)</td>
</tr>
<tr>
    <td><CopyableCode code="project_id" /></td>
    <td><code>string</code></td>
    <td>The project that owns the drive. (example: prj_abc123) (wire: projectId)</td>
</tr>
<tr>
    <td><CopyableCode code="drive_name" /></td>
    <td><code>string</code></td>
    <td>The name of the drive that this snapshot was created from. (wire: driveName)</td>
</tr>
<tr>
    <td><CopyableCode code="created_at" /></td>
    <td><code>number</code></td>
    <td>The time when the drive snapshot was created, in milliseconds since the epoch. (wire: createdAt)</td>
</tr>
<tr>
    <td><CopyableCode code="max_size_bytes" /></td>
    <td><code>number</code></td>
    <td>The drive snapshot size in bytes. (wire: maxSizeBytes)</td>
</tr>
<tr>
    <td><CopyableCode code="region" /></td>
    <td><code>string</code></td>
    <td>The region where the drive snapshot is stored. (example: iad1)</td>
</tr>
<tr>
    <td><CopyableCode code="size_bytes" /></td>
    <td><code>number</code></td>
    <td>The measured snapshot size in bytes. (wire: sizeBytes)</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="list">

This object contains information related to a Vercel Sandbox Drive Snapshot.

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
    <td><CopyableCode code="id" /></td>
    <td><code>string</code></td>
    <td>The unique drive snapshot ID. (example: drive_snap_abc123)</td>
</tr>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>The unique drive snapshot name within the drive. (example: backup)</td>
</tr>
<tr>
    <td><CopyableCode code="drive_id" /></td>
    <td><code>string</code></td>
    <td>The ID of the drive that this snapshot was created from. (wire: driveId)</td>
</tr>
<tr>
    <td><CopyableCode code="project_id" /></td>
    <td><code>string</code></td>
    <td>The project that owns the drive. (example: prj_abc123) (wire: projectId)</td>
</tr>
<tr>
    <td><CopyableCode code="drive_name" /></td>
    <td><code>string</code></td>
    <td>The name of the drive that this snapshot was created from. (wire: driveName)</td>
</tr>
<tr>
    <td><CopyableCode code="created_at" /></td>
    <td><code>number</code></td>
    <td>The time when the drive snapshot was created, in milliseconds since the epoch. (wire: createdAt)</td>
</tr>
<tr>
    <td><CopyableCode code="max_size_bytes" /></td>
    <td><code>number</code></td>
    <td>The drive snapshot size in bytes. (wire: maxSizeBytes)</td>
</tr>
<tr>
    <td><CopyableCode code="region" /></td>
    <td><code>string</code></td>
    <td>The region where the drive snapshot is stored. (example: iad1)</td>
</tr>
<tr>
    <td><CopyableCode code="size_bytes" /></td>
    <td><code>number</code></td>
    <td>The measured snapshot size in bytes. (wire: sizeBytes)</td>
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
    <td><a href="#parameter-drive_name"><code>drive_name</code></a>, <a href="#parameter-snapshot_name"><code>snapshot_name</code></a></td>
    <td><a href="#parameter-project_id"><code>project_id</code></a>, <a href="#parameter-team_id"><code>team_id</code></a>, <a href="#parameter-slug"><code>slug</code></a></td>
    <td>Retrieves a drive snapshot by its name.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-drive_name"><code>drive_name</code></a></td>
    <td><a href="#parameter-project_id"><code>project_id</code></a>, <a href="#parameter-limit"><code>limit</code></a>, <a href="#parameter-cursor"><code>cursor</code></a>, <a href="#parameter-sort_by"><code>sort_by</code></a>, <a href="#parameter-sort_order"><code>sort_order</code></a>, <a href="#parameter-team_id"><code>team_id</code></a>, <a href="#parameter-slug"><code>slug</code></a></td>
    <td>Retrieves a paginated list of snapshots from the given drive.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-drive_name"><code>drive_name</code></a>, <a href="#parameter-name"><code>name</code></a></td>
    <td><a href="#parameter-team_id"><code>team_id</code></a>, <a href="#parameter-slug"><code>slug</code></a></td>
    <td>Creates a read-only snapshot of a drive. The snapshot name must be unique within the drive.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-drive_name_or_id"><code>drive_name_or_id</code></a>, <a href="#parameter-snapshot_name_or_id"><code>snapshot_name_or_id</code></a></td>
    <td><a href="#parameter-project_id"><code>project_id</code></a>, <a href="#parameter-team_id"><code>team_id</code></a>, <a href="#parameter-slug"><code>slug</code></a></td>
    <td>Deletes a drive snapshot by name or ID from a drive identified by name or ID.</td>
</tr>
<tr>
    <td><a href="#fork"><CopyableCode code="fork" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-name"><code>name</code></a>, <a href="#parameter-snapshot_name"><code>snapshot_name</code></a>, <a href="#parameter-name"><code>name</code></a></td>
    <td><a href="#parameter-projectId"><code>projectId</code></a>, <a href="#parameter-teamId"><code>teamId</code></a>, <a href="#parameter-slug"><code>slug</code></a></td>
    <td>Create a writable drive from a named snapshot of the source drive.</td>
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
<tr id="parameter-drive_name">
    <td><CopyableCode code="drive_name" /></td>
    <td><code>string</code></td>
    <td>Name of the source drive.</td>
</tr>
<tr id="parameter-drive_name_or_id">
    <td><CopyableCode code="drive_name_or_id" /></td>
    <td><code>string</code></td>
    <td>The source drive name or ID.</td>
</tr>
<tr id="parameter-name">
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>Name of the source drive to fork.</td>
</tr>
<tr id="parameter-snapshot_name">
    <td><CopyableCode code="snapshot_name" /></td>
    <td><code>string</code></td>
    <td>Snapshot name, unique within the drive.</td>
</tr>
<tr id="parameter-snapshot_name_or_id">
    <td><CopyableCode code="snapshot_name_or_id" /></td>
    <td><code>string</code></td>
    <td>The snapshot name or ID within the drive.</td>
</tr>
<tr id="parameter-cursor">
    <td><CopyableCode code="cursor" /></td>
    <td><code>string</code></td>
    <td>Opaque pagination cursor from a previous response.</td>
</tr>
<tr id="parameter-limit">
    <td><CopyableCode code="limit" /></td>
    <td><code>integer</code></td>
    <td>Maximum number of snapshots to return in the response. Used for pagination.</td>
</tr>
<tr id="parameter-projectId">
    <td><CopyableCode code="projectId" /></td>
    <td><code>string</code></td>
    <td>The project ID or name associated with the drive. Required unless using a Vercel OIDC token scoped to a project.</td>
</tr>
<tr id="parameter-project_id">
    <td><CopyableCode code="project_id" /></td>
    <td><code>string</code></td>
    <td>The project ID or name associated with the drive. Required unless using a Vercel OIDC token scoped to a project. (wire: projectId)</td>
</tr>
<tr id="parameter-slug">
    <td><CopyableCode code="slug" /></td>
    <td><code>string</code></td>
    <td>The Team slug to perform the request on behalf of.</td>
</tr>
<tr id="parameter-sort_by">
    <td><CopyableCode code="sort_by" /></td>
    <td><code>string</code></td>
    <td>Field to sort snapshots by. (wire: sortBy)</td>
</tr>
<tr id="parameter-sort_order">
    <td><CopyableCode code="sort_order" /></td>
    <td><code>string</code></td>
    <td>Sort direction for results. (wire: sortOrder)</td>
</tr>
<tr id="parameter-teamId">
    <td><CopyableCode code="teamId" /></td>
    <td><code>string</code></td>
    <td>The Team identifier to perform the request on behalf of.</td>
</tr>
<tr id="parameter-team_id">
    <td><CopyableCode code="team_id" /></td>
    <td><code>string</code></td>
    <td>The Team identifier to perform the request on behalf of. (wire: teamId)</td>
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

Retrieves a drive snapshot by its name.

```sql
SELECT
id,
name,
drive_id,
project_id,
drive_name,
created_at,
max_size_bytes,
region,
size_bytes
FROM vercel.drives.snapshots
WHERE drive_name = '{{ drive_name }}' -- required
AND snapshot_name = '{{ snapshot_name }}' -- required
AND project_id = '{{ project_id }}'
AND team_id = '{{ team_id }}'
AND slug = '{{ slug }}'
;
```
</TabItem>
<TabItem value="list">

Retrieves a paginated list of snapshots from the given drive.

```sql
SELECT
id,
name,
drive_id,
project_id,
drive_name,
created_at,
max_size_bytes,
region,
size_bytes
FROM vercel.drives.snapshots
WHERE drive_name = '{{ drive_name }}' -- required
AND project_id = '{{ project_id }}'
AND limit = '{{ limit }}'
AND cursor = '{{ cursor }}'
AND sort_by = '{{ sort_by }}'
AND sort_order = '{{ sort_order }}'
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

Creates a read-only snapshot of a drive. The snapshot name must be unique within the drive.

```sql
INSERT INTO vercel.drives.snapshots (
name,
project_id,
drive_name,
team_id,
slug
)
SELECT 
'{{ name }}' /* required */,
'{{ project_id }}',
'{{ drive_name }}',
'{{ team_id }}',
'{{ slug }}'
RETURNING
snapshot
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: snapshots
  props:
    - name: drive_name
      value: "{{ drive_name }}"
      description: Required parameter for the snapshots resource.
    - name: name
      value: "{{ name }}"
      description: |
        Snapshot name, unique within the drive.
    - name: project_id
      value: "{{ project_id }}"
      description: |
        The project ID or name associated with the drive. Required unless using a Vercel OIDC token scoped to a project.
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


## `DELETE` examples

<Tabs
    defaultValue="delete"
    values={[
        { label: 'delete', value: 'delete' }
    ]}
>
<TabItem value="delete">

Deletes a drive snapshot by name or ID from a drive identified by name or ID.

```sql
DELETE FROM vercel.drives.snapshots
WHERE drive_name_or_id = '{{ drive_name_or_id }}' --required
AND snapshot_name_or_id = '{{ snapshot_name_or_id }}' --required
AND project_id = '{{ project_id }}'
AND team_id = '{{ team_id }}'
AND slug = '{{ slug }}'
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="fork"
    values={[
        { label: 'fork', value: 'fork' }
    ]}
>
<TabItem value="fork">

Create a writable drive from a named snapshot of the source drive.

```sql
EXEC vercel.drives.snapshots.fork 
@name='{{ name }}' --required, 
@snapshot_name='{{ snapshot_name }}' --required, 
@projectId='{{ projectId }}', 
@teamId='{{ teamId }}', 
@slug='{{ slug }}' 
@@json=
'{
"name": "{{ name }}"
}'
;
```
</TabItem>
</Tabs>
