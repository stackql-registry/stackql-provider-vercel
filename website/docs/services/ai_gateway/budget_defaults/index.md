--- 
title: budget_defaults
hide_title: false
hide_table_of_contents: false
keywords:
  - budget_defaults
  - ai_gateway
  - vercel
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the budget_defaults resource in the vercel ai_gateway service using SQL"
custom_edit_url: null
image: /img/stackql-vercel-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>budget_defaults</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="budget_defaults" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="vercel.ai_gateway.budget_defaults" /></td></tr>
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
<tr>
    <td><CopyableCode code="active" /></td>
    <td><code>boolean</code></td>
    <td> (false, true)</td>
</tr>
<tr>
    <td><CopyableCode code="alert_thresholds" /></td>
    <td><code>array</code></td>
    <td> (wire: alertThresholds)</td>
</tr>
<tr>
    <td><CopyableCode code="applies_to" /></td>
    <td><code>array</code></td>
    <td>`api-key` scope only: key spend attributions covered. Absent means both. (wire: appliesTo)</td>
</tr>
<tr>
    <td><CopyableCode code="created_at" /></td>
    <td><code>number</code></td>
    <td> (wire: createdAt)</td>
</tr>
<tr>
    <td><CopyableCode code="limit_amount" /></td>
    <td><code>number</code></td>
    <td> (wire: limitAmount)</td>
</tr>
<tr>
    <td><CopyableCode code="refresh_period" /></td>
    <td><code>string</code></td>
    <td> (daily, monthly, none, weekly) (wire: refreshPeriod)</td>
</tr>
<tr>
    <td><CopyableCode code="scope_type" /></td>
    <td><code>string</code></td>
    <td> (api-key, app, project, team, user) (wire: scopeType)</td>
</tr>
<tr>
    <td><CopyableCode code="updated_at" /></td>
    <td><code>number</code></td>
    <td> (wire: updatedAt)</td>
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
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td></td>
    <td><a href="#parameter-team_id"><code>team_id</code></a>, <a href="#parameter-slug"><code>slug</code></a></td>
    <td>List the team's AI Gateway budget defaults as a flat per-scope list (one row per team/project/api-key/user/app scope with a default set). An empty list is a normal state for the dashboard.</td>
</tr>
<tr>
    <td><a href="#upsert"><CopyableCode code="upsert" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-scope_type"><code>scope_type</code></a>, <a href="#parameter-limit_amount"><code>limit_amount</code></a></td>
    <td><a href="#parameter-team_id"><code>team_id</code></a>, <a href="#parameter-slug"><code>slug</code></a></td>
    <td>Create or update an AI Gateway budget default for one scope. Team-level authority only (owners/admins).</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-scope_type"><code>scope_type</code></a></td>
    <td><a href="#parameter-justification"><code>justification</code></a>, <a href="#parameter-team_id"><code>team_id</code></a>, <a href="#parameter-slug"><code>slug</code></a></td>
    <td>Delete an AI Gateway budget default for one scope. Team-level authority only (owners/admins).</td>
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
<tr id="parameter-scope_type">
    <td><CopyableCode code="scope_type" /></td>
    <td><code>string</code></td>
    <td>The budget default scope to delete. (wire: scopeType)</td>
</tr>
<tr id="parameter-justification">
    <td><CopyableCode code="justification" /></td>
    <td><code>string</code></td>
    <td>Why the budget is being changed, up to 500 characters. Recorded in the activity log and audit log drains, and sent in the ai-gateway.budget.updated webhook. Only recorded when scopeType is set.</td>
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
    defaultValue="list"
    values={[
        { label: 'list', value: 'list' }
    ]}
>
<TabItem value="list">

List the team's AI Gateway budget defaults as a flat per-scope list (one row per team/project/api-key/user/app scope with a default set). An empty list is a normal state for the dashboard.

```sql
SELECT
active,
alert_thresholds,
applies_to,
created_at,
limit_amount,
refresh_period,
scope_type,
updated_at
FROM vercel.ai_gateway.budget_defaults
WHERE team_id = '{{ team_id }}'
AND slug = '{{ slug }}'
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="upsert"
    values={[
        { label: 'upsert', value: 'upsert' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="upsert">

Create or update an AI Gateway budget default for one scope. Team-level authority only (owners/admins).

```sql
INSERT INTO vercel.ai_gateway.budget_defaults (
scope_type,
limit_amount,
refresh_period,
alert_thresholds,
applies_to,
justification,
team_id,
slug
)
SELECT 
'{{ scope_type }}' /* required */,
{{ limit_amount }} /* required */,
'{{ refresh_period }}',
'{{ alert_thresholds }}',
'{{ applies_to }}',
'{{ justification }}',
'{{ team_id }}',
'{{ slug }}'
RETURNING
active,
alert_thresholds,
applies_to,
created_at,
limit_amount,
refresh_period,
scope_type,
updated_at
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: budget_defaults
  props:
    - name: scope_type
      value: "{{ scope_type }}"
      valid_values: ['team', 'project', 'api-key', 'user', 'app']
    - name: limit_amount
      value: {{ limit_amount }}
      description: |
        Default budget limit in dollars.
    - name: refresh_period
      value: "{{ refresh_period }}"
      valid_values: ['daily', 'weekly', 'monthly', 'none']
    - name: alert_thresholds
      value:
        - {{ alert_thresholds }}
    - name: applies_to
      value:
        - "{{ applies_to }}"
      description: |
        Key spend attributions the api-key default covers. Only valid when scopeType is api-key. Omit to keep the stored value; unset means both.
    - name: justification
      value: "{{ justification }}"
      description: |
        Why the budget is being changed, up to 500 characters. Recorded in the activity log and audit log drains, and sent in the ai-gateway.budget.updated webhook.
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

Delete an AI Gateway budget default for one scope. Team-level authority only (owners/admins).

```sql
DELETE FROM vercel.ai_gateway.budget_defaults
WHERE scope_type = '{{ scope_type }}' --required
AND justification = '{{ justification }}'
AND team_id = '{{ team_id }}'
AND slug = '{{ slug }}'
;
```
</TabItem>
</Tabs>
