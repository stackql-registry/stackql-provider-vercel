--- 
title: dsync_groups
hide_title: false
hide_table_of_contents: false
keywords:
  - dsync_groups
  - organizations
  - vercel
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the dsync_groups resource in the vercel organizations service using SQL"
custom_edit_url: null
image: /img/stackql-vercel-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>dsync_groups</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="dsync_groups" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="vercel.organizations.dsync_groups" /></td></tr>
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

A group from the organization's Identity Provider directory, joined with its Directory Sync group configuration when one exists.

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
    <td>The group's name in the Identity Provider directory.</td>
</tr>
<tr>
    <td><CopyableCode code="directory_group_id" /></td>
    <td><code>string</code></td>
    <td> (wire: directoryGroupId)</td>
</tr>
<tr>
    <td><CopyableCode code="directory_id" /></td>
    <td><code>string</code></td>
    <td> (wire: directoryId)</td>
</tr>
<tr>
    <td><CopyableCode code="organization_id" /></td>
    <td><code>string</code></td>
    <td> (wire: organizationId)</td>
</tr>
<tr>
    <td><CopyableCode code="assignments" /></td>
    <td><code>object</code></td>
    <td>`null` when the group has no Directory Sync group configuration.</td>
</tr>
<tr>
    <td><CopyableCode code="created_at" /></td>
    <td><code>string</code></td>
    <td>`null` when the group has no Directory Sync group configuration. (wire: createdAt)</td>
</tr>
<tr>
    <td><CopyableCode code="updated_at" /></td>
    <td><code>string</code></td>
    <td>`null` when the group has no Directory Sync group configuration. (wire: updatedAt)</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="list">

A group from the organization's Identity Provider directory, joined with its Directory Sync group configuration when one exists.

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
    <td>The group's name in the Identity Provider directory.</td>
</tr>
<tr>
    <td><CopyableCode code="directory_group_id" /></td>
    <td><code>string</code></td>
    <td> (wire: directoryGroupId)</td>
</tr>
<tr>
    <td><CopyableCode code="directory_id" /></td>
    <td><code>string</code></td>
    <td> (wire: directoryId)</td>
</tr>
<tr>
    <td><CopyableCode code="organization_id" /></td>
    <td><code>string</code></td>
    <td> (wire: organizationId)</td>
</tr>
<tr>
    <td><CopyableCode code="assignments" /></td>
    <td><code>object</code></td>
    <td>`null` when the group has no Directory Sync group configuration.</td>
</tr>
<tr>
    <td><CopyableCode code="created_at" /></td>
    <td><code>string</code></td>
    <td>`null` when the group has no Directory Sync group configuration. (wire: createdAt)</td>
</tr>
<tr>
    <td><CopyableCode code="updated_at" /></td>
    <td><code>string</code></td>
    <td>`null` when the group has no Directory Sync group configuration. (wire: updatedAt)</td>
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
    <td><a href="#parameter-organization_id"><code>organization_id</code></a>, <a href="#parameter-group_id"><code>group_id</code></a></td>
    <td><a href="#parameter-team_id"><code>team_id</code></a>, <a href="#parameter-slug"><code>slug</code></a></td>
    <td>Get one group from the organization's Identity Provider directory, joined with its Directory Sync group configuration when one exists.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organization_id"><code>organization_id</code></a></td>
    <td><a href="#parameter-cursor"><code>cursor</code></a>, <a href="#parameter-limit"><code>limit</code></a>, <a href="#parameter-team_id"><code>team_id</code></a>, <a href="#parameter-slug"><code>slug</code></a></td>
    <td>List the groups in an organization's Identity Provider directory, along with their Directory Sync group configuration when one exists.</td>
</tr>
<tr>
    <td><a href="#replace"><CopyableCode code="replace" /></a></td>
    <td><CopyableCode code="replace" /></td>
    <td><a href="#parameter-organization_id"><code>organization_id</code></a>, <a href="#parameter-group_id"><code>group_id</code></a>, <a href="#parameter-assignments"><code>assignments</code></a></td>
    <td><a href="#parameter-if-_match"><code>if-_match</code></a>, <a href="#parameter-if-_none-_match"><code>if-_none-_match</code></a>, <a href="#parameter-team_id"><code>team_id</code></a>, <a href="#parameter-slug"><code>slug</code></a></td>
    <td>Create or replace one organization's Directory Sync group configuration. A save never starts the Organization's Directory Sync; before it starts syncing, saved configurations take effect once it does. While it is syncing, a save that would leave the root team without an owner or an Organization Admin is refused with `organization_lockout` unless `overrideLockout` is set.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-organization_id"><code>organization_id</code></a>, <a href="#parameter-group_id"><code>group_id</code></a></td>
    <td><a href="#parameter-if-_match"><code>if-_match</code></a>, <a href="#parameter-override_lockout"><code>override_lockout</code></a>, <a href="#parameter-team_id"><code>team_id</code></a>, <a href="#parameter-slug"><code>slug</code></a></td>
    <td>Delete one organization's Directory Sync group configuration. The last group granting OrgAdmin cannot be removed. While the Organization's Directory Sync is on, a deletion that would leave the root team without an owner or an Organization Admin is refused with `organization_lockout` unless `overrideLockout` is set.</td>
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
<tr id="parameter-group_id">
    <td><CopyableCode code="group_id" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-organization_id">
    <td><CopyableCode code="organization_id" /></td>
    <td><code>string</code></td>
    <td>The ID or slug of the organization.</td>
</tr>
<tr id="parameter-cursor">
    <td><CopyableCode code="cursor" /></td>
    <td><code>string</code></td>
    <td>Pagination cursor.</td>
</tr>
<tr id="parameter-if-_match">
    <td><CopyableCode code="if-_match" /></td>
    <td><code>string</code></td>
    <td> (wire: If-Match)</td>
</tr>
<tr id="parameter-if-_none-_match">
    <td><CopyableCode code="if-_none-_match" /></td>
    <td><code>string</code></td>
    <td> (wire: If-None-Match)</td>
</tr>
<tr id="parameter-limit">
    <td><CopyableCode code="limit" /></td>
    <td><code>number</code></td>
    <td>Number of groups to return.</td>
</tr>
<tr id="parameter-override_lockout">
    <td><CopyableCode code="override_lockout" /></td>
    <td><code>boolean</code></td>
    <td>Delete even if it would leave the root team without an owner or an Organization Admin. (wire: overrideLockout)</td>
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

Get one group from the organization's Identity Provider directory, joined with its Directory Sync group configuration when one exists.

```sql
SELECT
name,
directory_group_id,
directory_id,
organization_id,
assignments,
created_at,
updated_at
FROM vercel.organizations.dsync_groups
WHERE organization_id = '{{ organization_id }}' -- required
AND group_id = '{{ group_id }}' -- required
AND team_id = '{{ team_id }}'
AND slug = '{{ slug }}'
;
```
</TabItem>
<TabItem value="list">

List the groups in an organization's Identity Provider directory, along with their Directory Sync group configuration when one exists.

```sql
SELECT
name,
directory_group_id,
directory_id,
organization_id,
assignments,
created_at,
updated_at
FROM vercel.organizations.dsync_groups
WHERE organization_id = '{{ organization_id }}' -- required
AND cursor = '{{ cursor }}'
AND limit = '{{ limit }}'
AND team_id = '{{ team_id }}'
AND slug = '{{ slug }}'
;
```
</TabItem>
</Tabs>


## `REPLACE` examples

<Tabs
    defaultValue="replace"
    values={[
        { label: 'replace', value: 'replace' }
    ]}
>
<TabItem value="replace">

Create or replace one organization's Directory Sync group configuration. A save never starts the Organization's Directory Sync; before it starts syncing, saved configurations take effect once it does. While it is syncing, a save that would leave the root team without an owner or an Organization Admin is refused with `organization_lockout` unless `overrideLockout` is set.

```sql
REPLACE vercel.organizations.dsync_groups
SET 
assignments = '{{ assignments }}',
override_lockout = {{ override_lockout }}
WHERE 
organization_id = '{{ organization_id }}' --required
AND group_id = '{{ group_id }}' --required
AND assignments = '{{ assignments }}' --required
AND if-_match = '{{ if-_match}}'
AND if-_none-_match = '{{ if-_none-_match}}'
AND team_id = '{{ team_id}}'
AND slug = '{{ slug}}'
RETURNING
name,
directory_group_id,
directory_id,
organization_id,
assignments,
created_at,
updated_at;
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

Delete one organization's Directory Sync group configuration. The last group granting OrgAdmin cannot be removed. While the Organization's Directory Sync is on, a deletion that would leave the root team without an owner or an Organization Admin is refused with `organization_lockout` unless `overrideLockout` is set.

```sql
DELETE FROM vercel.organizations.dsync_groups
WHERE organization_id = '{{ organization_id }}' --required
AND group_id = '{{ group_id }}' --required
AND if-_match = '{{ if-_match }}'
AND override_lockout = '{{ override_lockout }}'
AND team_id = '{{ team_id }}'
AND slug = '{{ slug }}'
;
```
</TabItem>
</Tabs>
