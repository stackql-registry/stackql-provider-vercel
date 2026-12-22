--- 
title: task_logs
hide_title: false
hide_table_of_contents: false
keywords:
  - task_logs
  - ci
  - vercel
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the task_logs resource in the vercel ci service using SQL"
custom_edit_url: null
image: /img/stackql-vercel-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>task_logs</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="task_logs" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="vercel.ci.task_logs" /></td></tr>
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

Successfully fetched task log lines.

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
    <td><CopyableCode code="job_definition_id" /></td>
    <td><code>string</code></td>
    <td> (wire: jobDefinitionId)</td>
</tr>
<tr>
    <td><CopyableCode code="task_definition_id" /></td>
    <td><code>string</code></td>
    <td> (wire: taskDefinitionId)</td>
</tr>
<tr>
    <td><CopyableCode code="job_name" /></td>
    <td><code>string</code></td>
    <td> (wire: jobName)</td>
</tr>
<tr>
    <td><CopyableCode code="task_name" /></td>
    <td><code>string</code></td>
    <td> (wire: taskName)</td>
</tr>
<tr>
    <td><CopyableCode code="conclusion" /></td>
    <td><code></code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="job_run_attempt" /></td>
    <td><code>number</code></td>
    <td> (wire: jobRunAttempt)</td>
</tr>
<tr>
    <td><CopyableCode code="lines" /></td>
    <td><code>array</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="task_run_attempt" /></td>
    <td><code>number</code></td>
    <td> (wire: taskRunAttempt)</td>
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
    <td><a href="#parameter-invocation_id"><code>invocation_id</code></a>, <a href="#parameter-attempt"><code>attempt</code></a></td>
    <td><a href="#parameter-task"><code>task</code></a>, <a href="#parameter-conclusion"><code>conclusion</code></a>, <a href="#parameter-level"><code>level</code></a>, <a href="#parameter-search"><code>search</code></a>, <a href="#parameter-limit"><code>limit</code></a>, <a href="#parameter-team_id"><code>team_id</code></a>, <a href="#parameter-slug"><code>slug</code></a></td>
    <td>Returns log lines for the tasks of an invocation attempt in a single request, grouped by task. Tasks can be narrowed by name and by conclusion, for example `conclusion=failed` to fetch only the logs of failed tasks. With `search`, every matching task is searched at once and only tasks with matching lines are returned. Without `search`, a task restored from the remote cache returns the log of the run that produced the cache entry.</td>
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
<tr id="parameter-attempt">
    <td><CopyableCode code="attempt" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-invocation_id">
    <td><CopyableCode code="invocation_id" /></td>
    <td><code>string</code></td>
    <td>Invocation ID, with or without the `invo1_` prefix (for example, the ID from a `vercel.com/&lt;team&gt;/~/ci/&lt;id&gt;` URL).</td>
</tr>
<tr id="parameter-conclusion">
    <td><CopyableCode code="conclusion" /></td>
    <td><code>array</code></td>
    <td>Only return completed tasks with one of these conclusions.</td>
</tr>
<tr id="parameter-level">
    <td><CopyableCode code="level" /></td>
    <td><code>array</code></td>
    <td>Only return log lines with one of these levels.</td>
</tr>
<tr id="parameter-limit">
    <td><CopyableCode code="limit" /></td>
    <td><code>number</code></td>
    <td>Maximum number of tasks to return (default: 10, max: 25).</td>
</tr>
<tr id="parameter-search">
    <td><CopyableCode code="search" /></td>
    <td><code>string</code></td>
    <td>Only return log lines containing this text, ignoring case. Tasks without matching lines are left out, `limit` is ignored, and at most 1000 lines are returned.</td>
</tr>
<tr id="parameter-slug">
    <td><CopyableCode code="slug" /></td>
    <td><code>string</code></td>
    <td>The Team slug to perform the request on behalf of.</td>
</tr>
<tr id="parameter-task">
    <td><CopyableCode code="task" /></td>
    <td><code>array</code></td>
    <td>Only return tasks with one of these names (e.g., "web#test").</td>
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

Returns log lines for the tasks of an invocation attempt in a single request, grouped by task. Tasks can be narrowed by name and by conclusion, for example `conclusion=failed` to fetch only the logs of failed tasks. With `search`, every matching task is searched at once and only tasks with matching lines are returned. Without `search`, a task restored from the remote cache returns the log of the run that produced the cache entry.

```sql
SELECT
job_definition_id,
task_definition_id,
job_name,
task_name,
conclusion,
job_run_attempt,
lines,
task_run_attempt
FROM vercel.ci.task_logs
WHERE invocation_id = '{{ invocation_id }}' -- required
AND attempt = '{{ attempt }}' -- required
AND task = '{{ task }}'
AND conclusion = '{{ conclusion }}'
AND level = '{{ level }}'
AND search = '{{ search }}'
AND limit = '{{ limit }}'
AND team_id = '{{ team_id }}'
AND slug = '{{ slug }}'
;
```
</TabItem>
</Tabs>
