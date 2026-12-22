--- 
title: metric_metadata
hide_title: false
hide_table_of_contents: false
keywords:
  - metric_metadata
  - observability
  - vercel
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the metric_metadata resource in the vercel observability service using SQL"
custom_edit_url: null
image: /img/stackql-vercel-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>metric_metadata</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="metric_metadata" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="vercel.observability.metric_metadata" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="get"
    values={[
        { label: 'get', value: 'get' }
    ]}
>
<TabItem value="get">

The stored metadata, or `metadata: null` if none is configured.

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
    <td><CopyableCode code="created_at" /></td>
    <td><code>string</code></td>
    <td>Time the metadata was first saved. (wire: createdAt)</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Team-defined explanation of what the metric measures.</td>
</tr>
<tr>
    <td><CopyableCode code="metric" /></td>
    <td><code>string</code></td>
    <td>Name of the custom metric.</td>
</tr>
<tr>
    <td><CopyableCode code="unit" /></td>
    <td><code>string</code></td>
    <td>Display unit for the metric. (count, units, bytes, kilobytes, megabytes, gigabytes, terabytes, petabytes, nanoseconds, microseconds, milliseconds, seconds, minutes, hours, days, gigabyte_hour, percent)</td>
</tr>
<tr>
    <td><CopyableCode code="updated_at" /></td>
    <td><code>string</code></td>
    <td>Time the metadata was last updated. (wire: updatedAt)</td>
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
    <td><a href="#parameter-team_id"><code>team_id</code></a>, <a href="#parameter-metric"><code>metric</code></a></td>
    <td></td>
    <td>Returns the description and unit configured for a custom metric across the team. A null `metadata` field means no metadata is configured, not that the metric is unknown. Requires permission to read Observability data.</td>
</tr>
<tr>
    <td><a href="#replace"><CopyableCode code="replace" /></a></td>
    <td><CopyableCode code="replace" /></td>
    <td><a href="#parameter-team_id"><code>team_id</code></a>, <a href="#parameter-metric"><code>metric</code></a>, <a href="#parameter-unit"><code>unit</code></a></td>
    <td></td>
    <td>Creates or replaces the description and unit of a custom metric for the team without changing recorded observations. Omitting `description` removes the previous description. Requires permission to update Observability notebooks.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-team_id"><code>team_id</code></a>, <a href="#parameter-metric"><code>metric</code></a></td>
    <td></td>
    <td>Removes the description and unit configured for a custom metric across all projects in the team. The metric and its recorded observations are not deleted. Requires permission to update Observability notebooks.</td>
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
<tr id="parameter-metric">
    <td><CopyableCode code="metric" /></td>
    <td><code>string</code></td>
    <td>Name of the custom metric. The `vercel.` prefix is reserved for system metrics.</td>
</tr>
<tr id="parameter-team_id">
    <td><CopyableCode code="team_id" /></td>
    <td><code>string</code></td>
    <td>ID of the team for this request, not its slug. (wire: teamId)</td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="get"
    values={[
        { label: 'get', value: 'get' }
    ]}
>
<TabItem value="get">

Returns the description and unit configured for a custom metric across the team. A null `metadata` field means no metadata is configured, not that the metric is unknown. Requires permission to read Observability data.

```sql
SELECT
created_at,
description,
metric,
unit,
updated_at
FROM vercel.observability.metric_metadata
WHERE team_id = '{{ team_id }}' -- required
AND metric = '{{ metric }}' -- required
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

Creates or replaces the description and unit of a custom metric for the team without changing recorded observations. Omitting `description` removes the previous description. Requires permission to update Observability notebooks.

```sql
REPLACE vercel.observability.metric_metadata
SET 
description = '{{ description }}',
unit = '{{ unit }}'
WHERE 
team_id = '{{ team_id }}' --required
AND metric = '{{ metric }}' --required
AND unit = '{{ unit }}' --required
RETURNING
metadata;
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

Removes the description and unit configured for a custom metric across all projects in the team. The metric and its recorded observations are not deleted. Requires permission to update Observability notebooks.

```sql
DELETE FROM vercel.observability.metric_metadata
WHERE team_id = '{{ team_id }}' --required
AND metric = '{{ metric }}' --required
;
```
</TabItem>
</Tabs>
