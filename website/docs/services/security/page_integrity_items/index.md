--- 
title: page_integrity_items
hide_title: false
hide_table_of_contents: false
keywords:
  - page_integrity_items
  - security
  - vercel
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the page_integrity_items resource in the vercel security service using SQL"
custom_edit_url: null
image: /img/stackql-vercel-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>page_integrity_items</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="page_integrity_items" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="vercel.security.page_integrity_items" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="list"
    values={[
        { label: 'list', value: 'list' }
    ]}
>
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
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-project_id"><code>project_id</code></a></td>
    <td><a href="#parameter-kind"><code>kind</code></a>, <a href="#parameter-status"><code>status</code></a>, <a href="#parameter-environment"><code>environment</code></a>, <a href="#parameter-approval_scope"><code>approval_scope</code></a>, <a href="#parameter-q"><code>q</code></a>, <a href="#parameter-approval_rule_key"><code>approval_rule_key</code></a>, <a href="#parameter-limit"><code>limit</code></a>, <a href="#parameter-cursor"><code>cursor</code></a>, <a href="#parameter-team_id"><code>team_id</code></a>, <a href="#parameter-slug"><code>slug</code></a></td>
    <td>List Page Integrity inventory items (scripts and headers) for a project. The optional `environment` query param (`production` | `preview`) filters script and connect-src items by their sticky seen-in flags; header items carry no environment flags and are always returned.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-project_id"><code>project_id</code></a></td>
    <td><a href="#parameter-team_id"><code>team_id</code></a>, <a href="#parameter-slug"><code>slug</code></a></td>
    <td>Delete a resource (script or header) from the Page Integrity inventory</td>
</tr>
<tr>
    <td><a href="#clear"><CopyableCode code="clear" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-projectId"><code>projectId</code></a></td>
    <td><a href="#parameter-teamId"><code>teamId</code></a>, <a href="#parameter-slug"><code>slug</code></a></td>
    <td>Clear all Page Integrity inventory items for a project. Even if the inventory is already empty, this operation deletes saved `connect-src` normalization rules and disables blocking by switching enforcement to `report-only`.</td>
</tr>
<tr>
    <td><a href="#approve"><CopyableCode code="approve" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-projectId"><code>projectId</code></a>, <a href="#parameter-kind"><code>kind</code></a>, <a href="#parameter-id"><code>id</code></a>, <a href="#parameter-justification"><code>justification</code></a>, <a href="#parameter-hash"><code>hash</code></a></td>
    <td><a href="#parameter-teamId"><code>teamId</code></a>, <a href="#parameter-slug"><code>slug</code></a></td>
    <td>Approve a Page Integrity inventory item (script or header).</td>
</tr>
<tr>
    <td><a href="#reject"><CopyableCode code="reject" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-projectId"><code>projectId</code></a>, <a href="#parameter-kind"><code>kind</code></a>, <a href="#parameter-id"><code>id</code></a>, <a href="#parameter-hash"><code>hash</code></a></td>
    <td><a href="#parameter-teamId"><code>teamId</code></a>, <a href="#parameter-slug"><code>slug</code></a></td>
    <td>Reject a Page Integrity inventory item (script or header). For headers, reject moves the hash into `rejectedHashes` and deletes the embedded pending observation entry in one atomic header-row mutation.</td>
</tr>
<tr>
    <td><a href="#batch_approve"><CopyableCode code="batch_approve" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-projectId"><code>projectId</code></a>, <a href="#parameter-kind"><code>kind</code></a>, <a href="#parameter-justification"><code>justification</code></a>, <a href="#parameter-items"><code>items</code></a></td>
    <td><a href="#parameter-teamId"><code>teamId</code></a>, <a href="#parameter-slug"><code>slug</code></a></td>
    <td>Approve multiple Page Integrity inventory items of a single kind with one shared justification. Items are processed best-effort: `results` is index-aligned with the request's `items`, and each entry is either the per-item success payload or an `error`. The computed CSP source is recomputed once at the end instead of per item.</td>
</tr>
<tr>
    <td><a href="#batch_reject"><CopyableCode code="batch_reject" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-projectId"><code>projectId</code></a>, <a href="#parameter-kind"><code>kind</code></a>, <a href="#parameter-items"><code>items</code></a></td>
    <td><a href="#parameter-teamId"><code>teamId</code></a>, <a href="#parameter-slug"><code>slug</code></a></td>
    <td>Reject multiple Page Integrity inventory items of a single kind with one shared justification. Items are processed best-effort: `results` is index-aligned with the request's `items`, and each entry is either the per-item success payload or an `error`. The computed CSP source is recomputed once at the end instead of per item.</td>
</tr>
<tr>
    <td><a href="#batch_delete"><CopyableCode code="batch_delete" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-projectId"><code>projectId</code></a>, <a href="#parameter-kind"><code>kind</code></a>, <a href="#parameter-items"><code>items</code></a></td>
    <td><a href="#parameter-teamId"><code>teamId</code></a>, <a href="#parameter-slug"><code>slug</code></a></td>
    <td>Delete multiple Page Integrity inventory items of a single kind in one request. Items are processed best-effort: `results` is index-aligned with the request's `items`, and each entry is either the per-item success payload or an `error`. The computed CSP source is recomputed once at the end instead of per item.</td>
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
<tr id="parameter-projectId">
    <td><CopyableCode code="projectId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-project_id">
    <td><CopyableCode code="project_id" /></td>
    <td><code>string</code></td>
    <td> (wire: projectId)</td>
</tr>
<tr id="parameter-approval_rule_key">
    <td><CopyableCode code="approval_rule_key" /></td>
    <td><code>string</code></td>
    <td> (wire: approvalRuleKey)</td>
</tr>
<tr id="parameter-approval_scope">
    <td><CopyableCode code="approval_scope" /></td>
    <td><code>string</code></td>
    <td> (wire: approvalScope)</td>
</tr>
<tr id="parameter-cursor">
    <td><CopyableCode code="cursor" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-environment">
    <td><CopyableCode code="environment" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-kind">
    <td><CopyableCode code="kind" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-limit">
    <td><CopyableCode code="limit" /></td>
    <td><code>integer</code></td>
    <td></td>
</tr>
<tr id="parameter-q">
    <td><CopyableCode code="q" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-slug">
    <td><CopyableCode code="slug" /></td>
    <td><code>string</code></td>
    <td>The Team slug to perform the request on behalf of.</td>
</tr>
<tr id="parameter-status">
    <td><CopyableCode code="status" /></td>
    <td><code>string</code></td>
    <td></td>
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
    defaultValue="list"
    values={[
        { label: 'list', value: 'list' }
    ]}
>
<TabItem value="list">

List Page Integrity inventory items (scripts and headers) for a project. The optional `environment` query param (`production` | `preview`) filters script and connect-src items by their sticky seen-in flags; header items carry no environment flags and are always returned.

```sql
SELECT
*
FROM vercel.security.page_integrity_items
WHERE project_id = '{{ project_id }}' -- required
AND kind = '{{ kind }}'
AND status = '{{ status }}'
AND environment = '{{ environment }}'
AND approval_scope = '{{ approval_scope }}'
AND q = '{{ q }}'
AND approval_rule_key = '{{ approval_rule_key }}'
AND limit = '{{ limit }}'
AND cursor = '{{ cursor }}'
AND team_id = '{{ team_id }}'
AND slug = '{{ slug }}'
;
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

Delete a resource (script or header) from the Page Integrity inventory

```sql
DELETE FROM vercel.security.page_integrity_items
WHERE project_id = '{{ project_id }}' --required
AND team_id = '{{ team_id }}'
AND slug = '{{ slug }}'
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="clear"
    values={[
        { label: 'clear', value: 'clear' },
        { label: 'approve', value: 'approve' },
        { label: 'reject', value: 'reject' },
        { label: 'batch_approve', value: 'batch_approve' },
        { label: 'batch_reject', value: 'batch_reject' },
        { label: 'batch_delete', value: 'batch_delete' }
    ]}
>
<TabItem value="clear">

Clear all Page Integrity inventory items for a project. Even if the inventory is already empty, this operation deletes saved `connect-src` normalization rules and disables blocking by switching enforcement to `report-only`.

```sql
EXEC vercel.security.page_integrity_items.clear 
@projectId='{{ projectId }}' --required, 
@teamId='{{ teamId }}', 
@slug='{{ slug }}'
;
```
</TabItem>
<TabItem value="approve">

Approve a Page Integrity inventory item (script or header).

```sql
EXEC vercel.security.page_integrity_items.approve 
@projectId='{{ projectId }}' --required, 
@teamId='{{ teamId }}', 
@slug='{{ slug }}' 
@@json=
'{
"kind": "{{ kind }}", 
"id": "{{ id }}", 
"justification": "{{ justification }}", 
"scope": "{{ scope }}", 
"hash": "{{ hash }}", 
"allowlistScope": "{{ allowlistScope }}"
}'
;
```
</TabItem>
<TabItem value="reject">

Reject a Page Integrity inventory item (script or header). For headers, reject moves the hash into `rejectedHashes` and deletes the embedded pending observation entry in one atomic header-row mutation.

```sql
EXEC vercel.security.page_integrity_items.reject 
@projectId='{{ projectId }}' --required, 
@teamId='{{ teamId }}', 
@slug='{{ slug }}' 
@@json=
'{
"kind": "{{ kind }}", 
"id": "{{ id }}", 
"justification": "{{ justification }}", 
"hash": "{{ hash }}", 
"allowlistScope": "{{ allowlistScope }}"
}'
;
```
</TabItem>
<TabItem value="batch_approve">

Approve multiple Page Integrity inventory items of a single kind with one shared justification. Items are processed best-effort: `results` is index-aligned with the request's `items`, and each entry is either the per-item success payload or an `error`. The computed CSP source is recomputed once at the end instead of per item.

```sql
EXEC vercel.security.page_integrity_items.batch_approve 
@projectId='{{ projectId }}' --required, 
@teamId='{{ teamId }}', 
@slug='{{ slug }}' 
@@json=
'{
"kind": "{{ kind }}", 
"justification": "{{ justification }}", 
"items": "{{ items }}", 
"scope": "{{ scope }}"
}'
;
```
</TabItem>
<TabItem value="batch_reject">

Reject multiple Page Integrity inventory items of a single kind with one shared justification. Items are processed best-effort: `results` is index-aligned with the request's `items`, and each entry is either the per-item success payload or an `error`. The computed CSP source is recomputed once at the end instead of per item.

```sql
EXEC vercel.security.page_integrity_items.batch_reject 
@projectId='{{ projectId }}' --required, 
@teamId='{{ teamId }}', 
@slug='{{ slug }}' 
@@json=
'{
"kind": "{{ kind }}", 
"justification": "{{ justification }}", 
"items": "{{ items }}"
}'
;
```
</TabItem>
<TabItem value="batch_delete">

Delete multiple Page Integrity inventory items of a single kind in one request. Items are processed best-effort: `results` is index-aligned with the request's `items`, and each entry is either the per-item success payload or an `error`. The computed CSP source is recomputed once at the end instead of per item.

```sql
EXEC vercel.security.page_integrity_items.batch_delete 
@projectId='{{ projectId }}' --required, 
@teamId='{{ teamId }}', 
@slug='{{ slug }}' 
@@json=
'{
"kind": "{{ kind }}", 
"items": "{{ items }}"
}'
;
```
</TabItem>
</Tabs>
