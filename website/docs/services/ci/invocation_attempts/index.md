--- 
title: invocation_attempts
hide_title: false
hide_table_of_contents: false
keywords:
  - invocation_attempts
  - ci
  - vercel
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the invocation_attempts resource in the vercel ci service using SQL"
custom_edit_url: null
image: /img/stackql-vercel-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists an <code>invocation_attempts</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="invocation_attempts" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="vercel.ci.invocation_attempts" /></td></tr>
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

Successfully fetched the invocation.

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
    <td><CopyableCode code="invocation_id" /></td>
    <td><code>string</code></td>
    <td> (wire: invocationId)</td>
</tr>
<tr>
    <td><CopyableCode code="team_id" /></td>
    <td><code>string</code></td>
    <td> (wire: teamId)</td>
</tr>
<tr>
    <td><CopyableCode code="attempt" /></td>
    <td><code>number</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="bootstrapping_failed" /></td>
    <td><code>object</code></td>
    <td> (wire: bootstrappingFailed)</td>
</tr>
<tr>
    <td><CopyableCode code="bootstrapping_started" /></td>
    <td><code>object</code></td>
    <td> (wire: bootstrappingStarted)</td>
</tr>
<tr>
    <td><CopyableCode code="cancellation" /></td>
    <td><code>object</code></td>
    <td>Who asked to end the invocation early, when, and how. Present from the moment of the request, so an invocation that has it and is still in progress is being canceled or stopped.</td>
</tr>
<tr>
    <td><CopyableCode code="commit_sha" /></td>
    <td><code>string</code></td>
    <td> (wire: commitSha)</td>
</tr>
<tr>
    <td><CopyableCode code="completed" /></td>
    <td><code>object</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="created_at" /></td>
    <td><code>number</code></td>
    <td> (wire: createdAt)</td>
</tr>
<tr>
    <td><CopyableCode code="job_definitions_created" /></td>
    <td><code>object</code></td>
    <td> (wire: jobDefinitionsCreated)</td>
</tr>
<tr>
    <td><CopyableCode code="ref" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="repository_key" /></td>
    <td><code>string</code></td>
    <td> (wire: repositoryKey)</td>
</tr>
<tr>
    <td><CopyableCode code="run_conclusion" /></td>
    <td><code>object</code></td>
    <td>The aggregate outcome of every job in the invocation. Omitted while jobs are still running. Any canceled job → "canceled"; else any failed job → "failed"; any (non-cascade) skipped job → "skipped"; else "succeeded". Present on completed invocations written after the field shipped; absent on older rows. (wire: runConclusion)</td>
</tr>
<tr>
    <td><CopyableCode code="sandbox_named" /></td>
    <td><code>object</code></td>
    <td> (wire: sandboxNamed)</td>
</tr>
<tr>
    <td><CopyableCode code="sandbox_snapshotted" /></td>
    <td><code>object</code></td>
    <td> (wire: sandboxSnapshotted)</td>
</tr>
<tr>
    <td><CopyableCode code="setup_conclusion" /></td>
    <td><code>object</code></td>
    <td>The terminal setup result. Omitted while invocation setup is still running, and when the invocation was canceled before setup finished. (wire: setupConclusion)</td>
</tr>
<tr>
    <td><CopyableCode code="skipped" /></td>
    <td><code>object</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="source" /></td>
    <td><code></code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="status" /></td>
    <td><code></code></td>
    <td></td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="list">

Successfully listed invocation attempts.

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
    <td><CopyableCode code="invocation_id" /></td>
    <td><code>string</code></td>
    <td> (wire: invocationId)</td>
</tr>
<tr>
    <td><CopyableCode code="team_id" /></td>
    <td><code>string</code></td>
    <td> (wire: teamId)</td>
</tr>
<tr>
    <td><CopyableCode code="attempt" /></td>
    <td><code>number</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="bootstrapping_failed" /></td>
    <td><code>object</code></td>
    <td> (wire: bootstrappingFailed)</td>
</tr>
<tr>
    <td><CopyableCode code="bootstrapping_started" /></td>
    <td><code>object</code></td>
    <td> (wire: bootstrappingStarted)</td>
</tr>
<tr>
    <td><CopyableCode code="cancellation" /></td>
    <td><code>object</code></td>
    <td>Who asked to end the invocation early, when, and how. Present from the moment of the request, so an invocation that has it and is still in progress is being canceled or stopped.</td>
</tr>
<tr>
    <td><CopyableCode code="commit_sha" /></td>
    <td><code>string</code></td>
    <td> (wire: commitSha)</td>
</tr>
<tr>
    <td><CopyableCode code="completed" /></td>
    <td><code>object</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="created_at" /></td>
    <td><code>number</code></td>
    <td> (wire: createdAt)</td>
</tr>
<tr>
    <td><CopyableCode code="job_definitions_created" /></td>
    <td><code>object</code></td>
    <td> (wire: jobDefinitionsCreated)</td>
</tr>
<tr>
    <td><CopyableCode code="ref" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="repository_key" /></td>
    <td><code>string</code></td>
    <td> (wire: repositoryKey)</td>
</tr>
<tr>
    <td><CopyableCode code="run_conclusion" /></td>
    <td><code>object</code></td>
    <td>The aggregate outcome of every job in the invocation. Omitted while jobs are still running. Any canceled job → "canceled"; else any failed job → "failed"; any (non-cascade) skipped job → "skipped"; else "succeeded". Present on completed invocations written after the field shipped; absent on older rows. (wire: runConclusion)</td>
</tr>
<tr>
    <td><CopyableCode code="sandbox_named" /></td>
    <td><code>object</code></td>
    <td> (wire: sandboxNamed)</td>
</tr>
<tr>
    <td><CopyableCode code="sandbox_snapshotted" /></td>
    <td><code>object</code></td>
    <td> (wire: sandboxSnapshotted)</td>
</tr>
<tr>
    <td><CopyableCode code="setup_conclusion" /></td>
    <td><code>object</code></td>
    <td>The terminal setup result. Omitted while invocation setup is still running, and when the invocation was canceled before setup finished. (wire: setupConclusion)</td>
</tr>
<tr>
    <td><CopyableCode code="skipped" /></td>
    <td><code>object</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="source" /></td>
    <td><code></code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="status" /></td>
    <td><code></code></td>
    <td></td>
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
    <td><a href="#parameter-invocation_id"><code>invocation_id</code></a>, <a href="#parameter-attempt"><code>attempt</code></a></td>
    <td><a href="#parameter-team_id"><code>team_id</code></a>, <a href="#parameter-slug"><code>slug</code></a></td>
    <td>Get Invocation</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-invocation_id"><code>invocation_id</code></a></td>
    <td><a href="#parameter-team_id"><code>team_id</code></a>, <a href="#parameter-slug"><code>slug</code></a></td>
    <td>List Invocation Attempts</td>
</tr>
<tr>
    <td><a href="#retry"><CopyableCode code="retry" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-invocation_id"><code>invocation_id</code></a>, <a href="#parameter-attempt"><code>attempt</code></a></td>
    <td><a href="#parameter-teamId"><code>teamId</code></a>, <a href="#parameter-slug"><code>slug</code></a></td>
    <td>Retry Invocation</td>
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
<tr id="parameter-slug">
    <td><CopyableCode code="slug" /></td>
    <td><code>string</code></td>
    <td>The Team slug to perform the request on behalf of.</td>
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

Get Invocation

```sql
SELECT
invocation_id,
team_id,
attempt,
bootstrapping_failed,
bootstrapping_started,
cancellation,
commit_sha,
completed,
created_at,
job_definitions_created,
ref,
repository_key,
run_conclusion,
sandbox_named,
sandbox_snapshotted,
setup_conclusion,
skipped,
source,
status
FROM vercel.ci.invocation_attempts
WHERE invocation_id = '{{ invocation_id }}' -- required
AND attempt = '{{ attempt }}' -- required
AND team_id = '{{ team_id }}'
AND slug = '{{ slug }}'
;
```
</TabItem>
<TabItem value="list">

List Invocation Attempts

```sql
SELECT
invocation_id,
team_id,
attempt,
bootstrapping_failed,
bootstrapping_started,
cancellation,
commit_sha,
completed,
created_at,
job_definitions_created,
ref,
repository_key,
run_conclusion,
sandbox_named,
sandbox_snapshotted,
setup_conclusion,
skipped,
source,
status
FROM vercel.ci.invocation_attempts
WHERE invocation_id = '{{ invocation_id }}' -- required
AND team_id = '{{ team_id }}'
AND slug = '{{ slug }}'
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="retry"
    values={[
        { label: 'retry', value: 'retry' }
    ]}
>
<TabItem value="retry">

Retry Invocation

```sql
EXEC vercel.ci.invocation_attempts.retry 
@invocation_id='{{ invocation_id }}' --required, 
@attempt='{{ attempt }}' --required, 
@teamId='{{ teamId }}', 
@slug='{{ slug }}'
;
```
</TabItem>
</Tabs>
