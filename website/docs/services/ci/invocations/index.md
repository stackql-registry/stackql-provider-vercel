--- 
title: invocations
hide_title: false
hide_table_of_contents: false
keywords:
  - invocations
  - ci
  - vercel
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the invocations resource in the vercel ci service using SQL"
custom_edit_url: null
image: /img/stackql-vercel-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists an <code>invocations</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="invocations" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="vercel.ci.invocations" /></td></tr>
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

Successfully listed invocations.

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
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td></td>
    <td><a href="#parameter-provider"><code>provider</code></a>, <a href="#parameter-repository"><code>repository</code></a>, <a href="#parameter-branch_name"><code>branch_name</code></a>, <a href="#parameter-snapshot"><code>snapshot</code></a>, <a href="#parameter-status"><code>status</code></a>, <a href="#parameter-conclusion"><code>conclusion</code></a>, <a href="#parameter-source"><code>source</code></a>, <a href="#parameter-author_git_hub_id"><code>author_git_hub_id</code></a>, <a href="#parameter-author"><code>author</code></a>, <a href="#parameter-created_after"><code>created_after</code></a>, <a href="#parameter-created_before"><code>created_before</code></a>, <a href="#parameter-limit"><code>limit</code></a>, <a href="#parameter-cursor"><code>cursor</code></a>, <a href="#parameter-team_id"><code>team_id</code></a>, <a href="#parameter-slug"><code>slug</code></a></td>
    <td>List Invocations</td>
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
<tr id="parameter-author">
    <td><CopyableCode code="author" /></td>
    <td><code>string</code></td>
    <td>GitHub author login.</td>
</tr>
<tr id="parameter-author_git_hub_id">
    <td><CopyableCode code="author_git_hub_id" /></td>
    <td><code>string</code></td>
    <td> (wire: authorGitHubId)</td>
</tr>
<tr id="parameter-branch_name">
    <td><CopyableCode code="branch_name" /></td>
    <td><code>string</code></td>
    <td>Branch name (e.g., "main"). (wire: branchName)</td>
</tr>
<tr id="parameter-conclusion">
    <td><CopyableCode code="conclusion" /></td>
    <td><code>array</code></td>
    <td></td>
</tr>
<tr id="parameter-created_after">
    <td><CopyableCode code="created_after" /></td>
    <td><code>number</code></td>
    <td> (wire: createdAfter)</td>
</tr>
<tr id="parameter-created_before">
    <td><CopyableCode code="created_before" /></td>
    <td><code>number</code></td>
    <td> (wire: createdBefore)</td>
</tr>
<tr id="parameter-cursor">
    <td><CopyableCode code="cursor" /></td>
    <td><code>string</code></td>
    <td>Pagination cursor from a previous response.</td>
</tr>
<tr id="parameter-limit">
    <td><CopyableCode code="limit" /></td>
    <td><code>number</code></td>
    <td>Number of results per page (default: 20, max: 100).</td>
</tr>
<tr id="parameter-provider">
    <td><CopyableCode code="provider" /></td>
    <td><code>string</code></td>
    <td>Repository provider (e.g., "github").</td>
</tr>
<tr id="parameter-repository">
    <td><CopyableCode code="repository" /></td>
    <td><code>string</code></td>
    <td>Repository slug (e.g., "vercel/next.js").</td>
</tr>
<tr id="parameter-slug">
    <td><CopyableCode code="slug" /></td>
    <td><code>string</code></td>
    <td>The Team slug to perform the request on behalf of.</td>
</tr>
<tr id="parameter-snapshot">
    <td><CopyableCode code="snapshot" /></td>
    <td><code>string</code></td>
    <td>Snapshot/commit hash.</td>
</tr>
<tr id="parameter-source">
    <td><CopyableCode code="source" /></td>
    <td><code>array</code></td>
    <td></td>
</tr>
<tr id="parameter-status">
    <td><CopyableCode code="status" /></td>
    <td><code>array</code></td>
    <td></td>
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

List Invocations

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
FROM vercel.ci.invocations
WHERE provider = '{{ provider }}'
AND repository = '{{ repository }}'
AND branch_name = '{{ branch_name }}'
AND snapshot = '{{ snapshot }}'
AND status = '{{ status }}'
AND conclusion = '{{ conclusion }}'
AND source = '{{ source }}'
AND author_git_hub_id = '{{ author_git_hub_id }}'
AND author = '{{ author }}'
AND created_after = '{{ created_after }}'
AND created_before = '{{ created_before }}'
AND limit = '{{ limit }}'
AND cursor = '{{ cursor }}'
AND team_id = '{{ team_id }}'
AND slug = '{{ slug }}'
;
```
</TabItem>
</Tabs>
