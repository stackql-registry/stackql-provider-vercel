--- 
title: task_definitions
hide_title: false
hide_table_of_contents: false
keywords:
  - task_definitions
  - ci
  - vercel
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the task_definitions resource in the vercel ci service using SQL"
custom_edit_url: null
image: /img/stackql-vercel-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>task_definitions</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="task_definitions" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="vercel.ci.task_definitions" /></td></tr>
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

Successfully listed task definitions.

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
    <td><CopyableCode code="invocation_id" /></td>
    <td><code>string</code></td>
    <td> (wire: invocationId)</td>
</tr>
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
    <td><CopyableCode code="created_at" /></td>
    <td><code>number</code></td>
    <td> (wire: createdAt)</td>
</tr>
<tr>
    <td><CopyableCode code="dependency_task_definition_ids" /></td>
    <td><code>array</code></td>
    <td> (wire: dependencyTaskDefinitionIds)</td>
</tr>
<tr>
    <td><CopyableCode code="invocation_attempt" /></td>
    <td><code>number</code></td>
    <td> (wire: invocationAttempt)</td>
</tr>
<tr>
    <td><CopyableCode code="job_run_attempt" /></td>
    <td><code>number</code></td>
    <td> (wire: jobRunAttempt)</td>
</tr>
<tr>
    <td><CopyableCode code="operation" /></td>
    <td><code></code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="package_directory" /></td>
    <td><code>string</code></td>
    <td> (wire: packageDirectory)</td>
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
    <td><a href="#parameter-invocation_id"><code>invocation_id</code></a>, <a href="#parameter-attempt"><code>attempt</code></a>, <a href="#parameter-job_definition_id"><code>job_definition_id</code></a>, <a href="#parameter-run_attempt"><code>run_attempt</code></a></td>
    <td><a href="#parameter-team_id"><code>team_id</code></a>, <a href="#parameter-slug"><code>slug</code></a></td>
    <td>List Task Definitions</td>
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
<tr id="parameter-job_definition_id">
    <td><CopyableCode code="job_definition_id" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-run_attempt">
    <td><CopyableCode code="run_attempt" /></td>
    <td><code>string</code></td>
    <td></td>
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

List Task Definitions

```sql
SELECT
name,
invocation_id,
job_definition_id,
task_definition_id,
created_at,
dependency_task_definition_ids,
invocation_attempt,
job_run_attempt,
operation,
package_directory
FROM vercel.ci.task_definitions
WHERE invocation_id = '{{ invocation_id }}' -- required
AND attempt = '{{ attempt }}' -- required
AND job_definition_id = '{{ job_definition_id }}' -- required
AND run_attempt = '{{ run_attempt }}' -- required
AND team_id = '{{ team_id }}'
AND slug = '{{ slug }}'
;
```
</TabItem>
</Tabs>
