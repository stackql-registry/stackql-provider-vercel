--- 
title: health_checks
hide_title: false
hide_table_of_contents: false
keywords:
  - health_checks
  - rolling_release
  - vercel
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the health_checks resource in the vercel rolling_release service using SQL"
custom_edit_url: null
image: /img/stackql-vercel-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>health_checks</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="health_checks" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="vercel.rolling_release.health_checks" /></td></tr>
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

The stage's health-check runs, newest first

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
    <td><CopyableCode code="base_errors" /></td>
    <td><code>number</code></td>
    <td>Failed requests served by the base in the query window (wire: baseErrors)</td>
</tr>
<tr>
    <td><CopyableCode code="base_total_requests" /></td>
    <td><code>number</code></td>
    <td>Requests served by the base in the query window (wire: baseTotalRequests)</td>
</tr>
<tr>
    <td><CopyableCode code="canary_errors" /></td>
    <td><code>number</code></td>
    <td>Failed requests served by the canary in the query window (wire: canaryErrors)</td>
</tr>
<tr>
    <td><CopyableCode code="canary_total_requests" /></td>
    <td><code>number</code></td>
    <td>Requests served by the canary in the query window (wire: canaryTotalRequests)</td>
</tr>
<tr>
    <td><CopyableCode code="checked_at" /></td>
    <td><code>number</code></td>
    <td>Unix timestamp in milliseconds when the run was recorded (wire: checkedAt)</td>
</tr>
<tr>
    <td><CopyableCode code="decision" /></td>
    <td><code>string</code></td>
    <td>What the run led the release to do (ABORT, ADVANCE, CONTINUE) (example: CONTINUE)</td>
</tr>
<tr>
    <td><CopyableCode code="health_check_number" /></td>
    <td><code>number</code></td>
    <td>The run's number, increasing across the whole release (wire: healthCheckNumber)</td>
</tr>
<tr>
    <td><CopyableCode code="inconclusive_reason" /></td>
    <td><code>string</code></td>
    <td>Why the run was inconclusive (INVALID_COUNTS, METRICS_UNAVAILABLE, NO_TRAFFIC, PIPELINE_LAGGING) (example: NO_TRAFFIC) (wire: inconclusiveReason)</td>
</tr>
<tr>
    <td><CopyableCode code="p_value" /></td>
    <td><code>number</code></td>
    <td>The one-sided Fisher exact test p-value, omitted when the canary was no worse than the base or the run was inconclusive (wire: pValue)</td>
</tr>
<tr>
    <td><CopyableCode code="query_end_at" /></td>
    <td><code>number</code></td>
    <td>Unix timestamp in milliseconds of the end of the query window (wire: queryEndAt)</td>
</tr>
<tr>
    <td><CopyableCode code="query_start_at" /></td>
    <td><code>number</code></td>
    <td>Unix timestamp in milliseconds of the start of the query window (wire: queryStartAt)</td>
</tr>
<tr>
    <td><CopyableCode code="result" /></td>
    <td><code>string</code></td>
    <td>The run's outcome (FAIL, INCONCLUSIVE, PASS) (example: PASS)</td>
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
    <td><a href="#parameter-id_or_name"><code>id_or_name</code></a>, <a href="#parameter-release_id"><code>release_id</code></a>, <a href="#parameter-stage_index"><code>stage_index</code></a></td>
    <td><a href="#parameter-limit"><code>limit</code></a>, <a href="#parameter-until"><code>until</code></a>, <a href="#parameter-team_id"><code>team_id</code></a>, <a href="#parameter-slug"><code>slug</code></a></td>
    <td>Return the health-check runs of one stage of a rolling releases v2 release, newest first.</td>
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
<tr id="parameter-id_or_name">
    <td><CopyableCode code="id_or_name" /></td>
    <td><code>string</code></td>
    <td>Project ID or project name (URL-encoded)</td>
</tr>
<tr id="parameter-release_id">
    <td><CopyableCode code="release_id" /></td>
    <td><code>string</code></td>
    <td>The rolling release v2 release identifier</td>
</tr>
<tr id="parameter-stage_index">
    <td><CopyableCode code="stage_index" /></td>
    <td><code>integer</code></td>
    <td>The 0-based index into the release's stages</td>
</tr>
<tr id="parameter-limit">
    <td><CopyableCode code="limit" /></td>
    <td><code>integer</code></td>
    <td>Maximum number of health checks to return (max 100)</td>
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
<tr id="parameter-until">
    <td><CopyableCode code="until" /></td>
    <td><code>integer</code></td>
    <td>Get health checks with a healthCheckNumber below this one. Use the `next` value of the previous page.</td>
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

Return the health-check runs of one stage of a rolling releases v2 release, newest first.

```sql
SELECT
base_errors,
base_total_requests,
canary_errors,
canary_total_requests,
checked_at,
decision,
health_check_number,
inconclusive_reason,
p_value,
query_end_at,
query_start_at,
result
FROM vercel.rolling_release.health_checks
WHERE id_or_name = '{{ id_or_name }}' -- required
AND release_id = '{{ release_id }}' -- required
AND stage_index = '{{ stage_index }}' -- required
AND limit = '{{ limit }}'
AND until = '{{ until }}'
AND team_id = '{{ team_id }}'
AND slug = '{{ slug }}'
;
```
</TabItem>
</Tabs>
