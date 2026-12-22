--- 
title: teams
hide_title: false
hide_table_of_contents: false
keywords:
  - teams
  - organizations
  - vercel
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the teams resource in the vercel organizations service using SQL"
custom_edit_url: null
image: /img/stackql-vercel-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>teams</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="teams" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="vercel.organizations.teams" /></td></tr>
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

An org-team link enriched with the linked team's display fields, as returned by the list-teams endpoint. We project to an explicit flat interface instead of spreading the ElectroDB `OrganizationTeamItem` because its recursive generics break the OpenAPI generator (which would silently drop the route).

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
    <td>The Team's display name, or `null` if none has been set.</td>
</tr>
<tr>
    <td><CopyableCode code="organization_id" /></td>
    <td><code>string</code></td>
    <td>The ID of the organization the team belongs to. (wire: organizationId)</td>
</tr>
<tr>
    <td><CopyableCode code="team_id" /></td>
    <td><code>string</code></td>
    <td>The Team's unique identifier. (wire: teamId)</td>
</tr>
<tr>
    <td><CopyableCode code="avatar" /></td>
    <td><code>string</code></td>
    <td>The ID of the file used as the Team's avatar, or `null` if none.</td>
</tr>
<tr>
    <td><CopyableCode code="billing_plan" /></td>
    <td><code>string</code></td>
    <td>Billing profile of the organization link: how this team settles within the organization. This is not the team's billing.plan or planIteration. Links with `enterprise` billing participate in organization-level billing and usage rollups. This field is optional for legacy links that have no stored profile. (enterprise, platform) (wire: billingPlan)</td>
</tr>
<tr>
    <td><CopyableCode code="created_at" /></td>
    <td><code>string</code></td>
    <td>ISO timestamp of when the team was linked to the organization. (wire: createdAt)</td>
</tr>
<tr>
    <td><CopyableCode code="dsync_mode" /></td>
    <td><code>string</code></td>
    <td>Whether the organization's Directory Sync manages the team's memberships. (organization, team) (wire: dsyncMode)</td>
</tr>
<tr>
    <td><CopyableCode code="member_count" /></td>
    <td><code>number</code></td>
    <td>Present only when the request sets `includeMemberCount=true`. Number of members on the Team, including pending memberships and organization Directory Sync grants. Excludes suppressed memberships and email invitations that do not have a membership record. (wire: memberCount)</td>
</tr>
<tr>
    <td><CopyableCode code="requires_authentication" /></td>
    <td><code>boolean</code></td>
    <td>Whether the caller would need to authenticate again when opening this child team. Omitted unless requested by an OrgAdmin and the status is known. (false, true) (wire: requiresAuthentication)</td>
</tr>
<tr>
    <td><CopyableCode code="saml" /></td>
    <td><code>object</code></td>
    <td>The team's own SAML Single Sign-On configuration. Absent when the team has none. A team can keep its own configuration while `ssoMode` or `dsyncMode` is `organization`.</td>
</tr>
<tr>
    <td><CopyableCode code="slug" /></td>
    <td><code>string</code></td>
    <td>The Team's slug, unique across Vercel.</td>
</tr>
<tr>
    <td><CopyableCode code="sso_mode" /></td>
    <td><code>string</code></td>
    <td> (organization, team) (wire: ssoMode)</td>
</tr>
<tr>
    <td><CopyableCode code="updated_at" /></td>
    <td><code>string</code></td>
    <td>ISO timestamp of when the link was last updated. (wire: updatedAt)</td>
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
    <td><a href="#parameter-organization_id"><code>organization_id</code></a></td>
    <td><a href="#parameter-cursor"><code>cursor</code></a>, <a href="#parameter-billing_plan"><code>billing_plan</code></a>, <a href="#parameter-include_member_count"><code>include_member_count</code></a>, <a href="#parameter-include_authentication_status"><code>include_authentication_status</code></a></td>
    <td>List up to 100 teams in an organization, each enriched with the team's slug, name, and avatar. Set `includeMemberCount` to include counts that include pending memberships and organization Directory Sync grants, while excluding suppressed memberships and email invitations without a membership record. Teams whose underlying record no longer exists are omitted, so a page may contain fewer teams than the page size (or be empty) while still returning a `cursor`; paginate until `cursor` is absent. With `billingPlan=enterprise`, `teams` contains the organization's billing team and Enterprise child teams. With `billingPlan=platform`, it contains Platform child teams, including legacy child links without a billing plan. This endpoint is in private beta. Contact your Vercel account team for access.</td>
</tr>
<tr>
    <td><a href="#add"><CopyableCode code="add" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-organization_id"><code>organization_id</code></a>, <a href="#parameter-mode"><code>mode</code></a>, <a href="#parameter-slug"><code>slug</code></a>, <a href="#parameter-name"><code>name</code></a>, <a href="#parameter-team_id"><code>team_id</code></a>, <a href="#parameter-billing_plan"><code>billing_plan</code></a></td>
    <td></td>
    <td>Create a new team under an organization, or add an existing team. In `mode: "create"`, pass `slug` and `name` to create a new child team. In `mode: "create"`, `billingPlan` is optional and defaults to `platform`. In `mode: "link"`, pass `teamId` or `slug` to add an existing team. In `mode: "link"`, `billingPlan` is required (`platform` or `enterprise`). A `platform` child team runs on Pro, and its usage rolls up to the organization's billing team. An `enterprise` child team draws down the organization's Flex commit. The API cannot delete an `enterprise` child team. Both modes return the organization-team link. This endpoint is in private beta. Contact your Vercel account team for access.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-organization_id"><code>organization_id</code></a>, <a href="#parameter-target_team_id"><code>target_team_id</code></a></td>
    <td></td>
    <td>Delete a team in an organization. This call deletes the team. The team does not continue as a team outside the organization. Vercel deletes the projects, domains, aliases, and deployments of the team in the background. After the call, `GET /v2/teams/&#123;teamId&#125;` returns `403` (`Not authorized`), not `404`. The team does not appear in `GET /v1/organizations/&#123;organizationId&#125;/teams`. This endpoint is in private beta. Contact your Vercel account team for access.</td>
</tr>
<tr>
    <td><a href="#update_dsync_mode"><CopyableCode code="update_dsync_mode" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-organization_id"><code>organization_id</code></a>, <a href="#parameter-target_team_id"><code>target_team_id</code></a>, <a href="#parameter-dsyncMode"><code>dsyncMode</code></a></td>
    <td><a href="#parameter-slug"><code>slug</code></a>, <a href="#parameter-teamId"><code>teamId</code></a></td>
    <td>Select whether one Organization team's memberships are governed by the Organization's Directory Sync or by the team's own directory. The team's own directory connection is kept either way. Before the Organization's Directory Sync starts syncing, organization mode takes effect once it does. While it is syncing, a change of the root team that would leave it without an owner or an Organization Admin is refused with `organization_lockout` unless `overrideLockout` is set.</td>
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
<tr id="parameter-organization_id">
    <td><CopyableCode code="organization_id" /></td>
    <td><code>string</code></td>
    <td>The ID or slug of the organization.</td>
</tr>
<tr id="parameter-target_team_id">
    <td><CopyableCode code="target_team_id" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-billing_plan">
    <td><CopyableCode code="billing_plan" /></td>
    <td><code>string</code></td>
    <td>Filter by child-team billing plan. Enterprise includes the org billing team. Platform includes legacy child links with no billing plan and excludes the org billing team. (wire: billingPlan)</td>
</tr>
<tr id="parameter-cursor">
    <td><CopyableCode code="cursor" /></td>
    <td><code>string</code></td>
    <td>Pagination cursor.</td>
</tr>
<tr id="parameter-include_authentication_status">
    <td><CopyableCode code="include_authentication_status" /></td>
    <td><code>boolean</code></td>
    <td>When true, includes the requesting OrgAdmin's authentication status for each child team where it can be determined. (wire: includeAuthenticationStatus)</td>
</tr>
<tr id="parameter-include_member_count">
    <td><CopyableCode code="include_member_count" /></td>
    <td><code>boolean</code></td>
    <td>When true, includes each team's member count, including organization Directory Sync members. Counting Directory Sync members can add latency. (wire: includeMemberCount)</td>
</tr>
<tr id="parameter-slug">
    <td><CopyableCode code="slug" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-teamId">
    <td><CopyableCode code="teamId" /></td>
    <td><code>string</code></td>
    <td>The Team identifier to perform the request on behalf of.</td>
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

List up to 100 teams in an organization, each enriched with the team's slug, name, and avatar. Set `includeMemberCount` to include counts that include pending memberships and organization Directory Sync grants, while excluding suppressed memberships and email invitations without a membership record. Teams whose underlying record no longer exists are omitted, so a page may contain fewer teams than the page size (or be empty) while still returning a `cursor`; paginate until `cursor` is absent. With `billingPlan=enterprise`, `teams` contains the organization's billing team and Enterprise child teams. With `billingPlan=platform`, it contains Platform child teams, including legacy child links without a billing plan. This endpoint is in private beta. Contact your Vercel account team for access.

```sql
SELECT
name,
organization_id,
team_id,
avatar,
billing_plan,
created_at,
dsync_mode,
member_count,
requires_authentication,
saml,
slug,
sso_mode,
updated_at
FROM vercel.organizations.teams
WHERE organization_id = '{{ organization_id }}' -- required
AND cursor = '{{ cursor }}'
AND billing_plan = '{{ billing_plan }}'
AND include_member_count = '{{ include_member_count }}'
AND include_authentication_status = '{{ include_authentication_status }}'
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="add"
    values={[
        { label: 'add', value: 'add' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="add">

Create a new team under an organization, or add an existing team. In `mode: "create"`, pass `slug` and `name` to create a new child team. In `mode: "create"`, `billingPlan` is optional and defaults to `platform`. In `mode: "link"`, pass `teamId` or `slug` to add an existing team. In `mode: "link"`, `billingPlan` is required (`platform` or `enterprise`). A `platform` child team runs on Pro, and its usage rolls up to the organization's billing team. An `enterprise` child team draws down the organization's Flex commit. The API cannot delete an `enterprise` child team. Both modes return the organization-team link. This endpoint is in private beta. Contact your Vercel account team for access.

```sql
INSERT INTO vercel.organizations.teams (
mode,
team_id,
slug,
name,
billing_plan,
organization_id
)
SELECT 
'{{ mode }}' /* required */,
'{{ team_id }}' /* required */,
'{{ slug }}' /* required */,
'{{ name }}' /* required */,
'{{ billing_plan }}' /* required */,
'{{ organization_id }}'
RETURNING
organization_id,
team_id,
billing_plan,
created_at,
dsync_mode,
sso_mode,
updated_at
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: teams
  props:
    - name: organization_id
      value: "{{ organization_id }}"
      description: Required parameter for the teams resource.
    - name: mode
      value: "{{ mode }}"
      description: |
        Whether to create a new team under the organization ("create") or link an existing one ("link").
      valid_values: ['create', 'link']
    - name: team_id
      value: "{{ team_id }}"
      description: |
        The ID of an existing team to add to the organization (link mode).
    - name: slug
      value: "{{ slug }}"
      description: |
        The slug of an existing team to link, or the slug for a new team to create.
    - name: name
      value: "{{ name }}"
      description: |
        The display name for a new team. Required in create mode; rejected in link mode.
    - name: billing_plan
      value: "{{ billing_plan }}"
      description: |
        The billing plan for the child team. Required for \`mode: "link"\`. Optional for \`mode: "create"\` (defaults to \`platform\`). A \`platform\` child team runs on Pro, and its usage rolls up to the organization's billing team. An \`enterprise\` child team draws down the organization's Flex commit. The API cannot delete an \`enterprise\` child team.
      valid_values: ['enterprise', 'platform']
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

Delete a team in an organization. This call deletes the team. The team does not continue as a team outside the organization. Vercel deletes the projects, domains, aliases, and deployments of the team in the background. After the call, `GET /v2/teams/&#123;teamId&#125;` returns `403` (`Not authorized`), not `404`. The team does not appear in `GET /v1/organizations/&#123;organizationId&#125;/teams`. This endpoint is in private beta. Contact your Vercel account team for access.

```sql
DELETE FROM vercel.organizations.teams
WHERE organization_id = '{{ organization_id }}' --required
AND target_team_id = '{{ target_team_id }}' --required
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="update_dsync_mode"
    values={[
        { label: 'update_dsync_mode', value: 'update_dsync_mode' }
    ]}
>
<TabItem value="update_dsync_mode">

Select whether one Organization team's memberships are governed by the Organization's Directory Sync or by the team's own directory. The team's own directory connection is kept either way. Before the Organization's Directory Sync starts syncing, organization mode takes effect once it does. While it is syncing, a change of the root team that would leave it without an owner or an Organization Admin is refused with `organization_lockout` unless `overrideLockout` is set.

```sql
EXEC vercel.organizations.teams.update_dsync_mode 
@organization_id='{{ organization_id }}' --required, 
@target_team_id='{{ target_team_id }}' --required, 
@slug='{{ slug }}', 
@teamId='{{ teamId }}' 
@@json=
'{
"dsyncMode": "{{ dsyncMode }}", 
"overrideLockout": {{ overrideLockout }}
}'
;
```
</TabItem>
</Tabs>
