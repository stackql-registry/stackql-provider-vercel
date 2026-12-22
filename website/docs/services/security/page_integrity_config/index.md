--- 
title: page_integrity_config
hide_title: false
hide_table_of_contents: false
keywords:
  - page_integrity_config
  - security
  - vercel
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the page_integrity_config resource in the vercel security service using SQL"
custom_edit_url: null
image: /img/stackql-vercel-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>page_integrity_config</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="page_integrity_config" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="vercel.security.page_integrity_config" /></td></tr>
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
    <td><CopyableCode code="allow_unsafe_script_src_keywords" /></td>
    <td><code>boolean</code></td>
    <td> (false, true) (wire: allowUnsafeScriptSrcKeywords)</td>
</tr>
<tr>
    <td><CopyableCode code="compiled_path_regexes" /></td>
    <td><code>array</code></td>
    <td> (wire: compiledPathRegexes)</td>
</tr>
<tr>
    <td><CopyableCode code="computed_connect_src" /></td>
    <td><code>string</code></td>
    <td> (wire: computedConnectSrc)</td>
</tr>
<tr>
    <td><CopyableCode code="computed_script_src" /></td>
    <td><code>string</code></td>
    <td> (wire: computedScriptSrc)</td>
</tr>
<tr>
    <td><CopyableCode code="connect_src_normalization_rules" /></td>
    <td><code>object</code></td>
    <td> (wire: connectSrcNormalizationRules)</td>
</tr>
<tr>
    <td><CopyableCode code="enabled" /></td>
    <td><code>boolean</code></td>
    <td> (false, true)</td>
</tr>
<tr>
    <td><CopyableCode code="enabled_for_paths" /></td>
    <td><code>array</code></td>
    <td> (wire: enabledForPaths)</td>
</tr>
<tr>
    <td><CopyableCode code="enforce_percentage" /></td>
    <td><code>number</code></td>
    <td> (wire: enforcePercentage)</td>
</tr>
<tr>
    <td><CopyableCode code="enforcement_scope" /></td>
    <td><code>string</code></td>
    <td> (all, preview) (wire: enforcementScope)</td>
</tr>
<tr>
    <td><CopyableCode code="enforcement_warnings" /></td>
    <td><code>array</code></td>
    <td> (wire: enforcementWarnings)</td>
</tr>
<tr>
    <td><CopyableCode code="mode" /></td>
    <td><code>string</code></td>
    <td> (enforce, report-only)</td>
</tr>
<tr>
    <td><CopyableCode code="new_resource_blocking_policy" /></td>
    <td><code>string</code></td>
    <td> (allow, block) (wire: newResourceBlockingPolicy)</td>
</tr>
<tr>
    <td><CopyableCode code="notifications" /></td>
    <td><code>object</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="omit_script_nonce" /></td>
    <td><code>boolean</code></td>
    <td> (false, true) (wire: omitScriptNonce)</td>
</tr>
<tr>
    <td><CopyableCode code="runtime_findings" /></td>
    <td><code>array</code></td>
    <td> (wire: runtimeFindings)</td>
</tr>
<tr>
    <td><CopyableCode code="script_approval_rules" /></td>
    <td><code>object</code></td>
    <td> (wire: scriptApprovalRules)</td>
</tr>
<tr>
    <td><CopyableCode code="updated_at" /></td>
    <td><code>number</code></td>
    <td> (wire: updatedAt)</td>
</tr>
<tr>
    <td><CopyableCode code="updated_by" /></td>
    <td><code>string</code></td>
    <td> (wire: updatedBy)</td>
</tr>
<tr>
    <td><CopyableCode code="updater" /></td>
    <td><code>object</code></td>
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
    <td><a href="#parameter-project_id"><code>project_id</code></a></td>
    <td><a href="#parameter-team_id"><code>team_id</code></a>, <a href="#parameter-slug"><code>slug</code></a></td>
    <td>Retrieve the Page Integrity configuration for a project</td>
</tr>
<tr>
    <td><a href="#replace"><CopyableCode code="replace" /></a></td>
    <td><CopyableCode code="replace" /></td>
    <td><a href="#parameter-project_id"><code>project_id</code></a>, <a href="#parameter-enabled"><code>enabled</code></a>, <a href="#parameter-mode"><code>mode</code></a>, <a href="#parameter-enabled_for_paths"><code>enabled_for_paths</code></a></td>
    <td><a href="#parameter-team_id"><code>team_id</code></a>, <a href="#parameter-slug"><code>slug</code></a></td>
    <td>Create or update the Page Integrity configuration for a project</td>
</tr>
<tr>
    <td><a href="#preview_csp"><CopyableCode code="preview_csp" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-projectId"><code>projectId</code></a></td>
    <td><a href="#parameter-mode"><code>mode</code></a>, <a href="#parameter-newResourceBlockingPolicy"><code>newResourceBlockingPolicy</code></a>, <a href="#parameter-teamId"><code>teamId</code></a>, <a href="#parameter-slug"><code>slug</code></a></td>
    <td>Preview the CSP directives Page Integrity would enforce for a project.</td>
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
<tr id="parameter-mode">
    <td><CopyableCode code="mode" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-newResourceBlockingPolicy">
    <td><CopyableCode code="newResourceBlockingPolicy" /></td>
    <td><code>string</code></td>
    <td></td>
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
        { label: 'get', value: 'get' }
    ]}
>
<TabItem value="get">

Retrieve the Page Integrity configuration for a project

```sql
SELECT
allow_unsafe_script_src_keywords,
compiled_path_regexes,
computed_connect_src,
computed_script_src,
connect_src_normalization_rules,
enabled,
enabled_for_paths,
enforce_percentage,
enforcement_scope,
enforcement_warnings,
mode,
new_resource_blocking_policy,
notifications,
omit_script_nonce,
runtime_findings,
script_approval_rules,
updated_at,
updated_by,
updater
FROM vercel.security.page_integrity_config
WHERE project_id = '{{ project_id }}' -- required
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

Create or update the Page Integrity configuration for a project

```sql
REPLACE vercel.security.page_integrity_config
SET 
enabled = {{ enabled }},
mode = '{{ mode }}',
enforcement_scope = '{{ enforcement_scope }}',
enforce_percentage = {{ enforce_percentage }},
new_resource_blocking_policy = '{{ new_resource_blocking_policy }}',
allow_unsafe_script_src_keywords = {{ allow_unsafe_script_src_keywords }},
omit_script_nonce = {{ omit_script_nonce }},
enabled_for_paths = '{{ enabled_for_paths }}',
notifications = '{{ notifications }}',
connect_src_normalization_rules = '{{ connect_src_normalization_rules }}',
script_approval_rules = '{{ script_approval_rules }}'
WHERE 
project_id = '{{ project_id }}' --required
AND enabled = {{ enabled }} --required
AND mode = '{{ mode }}' --required
AND enabled_for_paths = '{{ enabled_for_paths }}' --required
AND team_id = '{{ team_id}}'
AND slug = '{{ slug}}'
RETURNING
allow_unsafe_script_src_keywords,
compiled_path_regexes,
computed_script_src,
connect_src_normalization_rules,
enabled,
enabled_for_paths,
enforce_percentage,
enforcement_scope,
mode,
new_resource_blocking_policy,
notifications,
omit_script_nonce,
script_approval_rules,
updated_at,
updated_by,
updater;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="preview_csp"
    values={[
        { label: 'preview_csp', value: 'preview_csp' }
    ]}
>
<TabItem value="preview_csp">

Preview the CSP directives Page Integrity would enforce for a project.

```sql
EXEC vercel.security.page_integrity_config.preview_csp 
@projectId='{{ projectId }}' --required, 
@mode='{{ mode }}', 
@newResourceBlockingPolicy='{{ newResourceBlockingPolicy }}', 
@teamId='{{ teamId }}', 
@slug='{{ slug }}'
;
```
</TabItem>
</Tabs>
