/*
 * Exact type definitions copied from packages/core/src/{sync,jellyfin} so
 * @aiostreams/web typechecks cleanly without pulling in truncated server code.
 */

export type RepeatMode = 'RepeatOne' | 'RepeatAll' | 'RepeatNone';
export type ShuffleMode = 'Sorted' | 'Shuffle';
export type QueueMode = 'Queue' | 'QueueNext';

export interface QueueItem {
  ref: string;
  runtimeMs: number;
}

export interface PlaylistItem extends QueueItem {
  playlistItemId: string;
}

export type GroupStateType = 'Idle' | 'Waiting' | 'Paused' | 'Playing';
export type CommandType = 'Unpause' | 'Pause' | 'Stop' | 'Seek';
export type QueueUpdateReason =
  | 'NewPlaylist'
  | 'SetCurrentItem'
  | 'RemoveItems'
  | 'MoveItem'
  | 'Queue'
  | 'QueueNext'
  | 'NextItem'
  | 'PreviousItem'
  | 'RepeatMode'
  | 'ShuffleMode';

export type GroupRequest =
  | { type: 'Play'; items: QueueItem[]; index: number; startMs: number }
  | { type: 'SetPlaylistItem'; playlistItemId: string }
  | {
      type: 'RemoveFromPlaylist';
      playlistItemIds: string[];
      clearPlaylist: boolean;
      clearPlayingItem: boolean;
    }
  | { type: 'MovePlaylistItem'; playlistItemId: string; newIndex: number }
  | { type: 'Queue'; items: QueueItem[]; mode: QueueMode }
  | { type: 'Unpause' }
  | { type: 'Pause' }
  | { type: 'Stop' }
  | { type: 'Seek'; positionMs: number }
  | {
      type: 'Buffer' | 'Ready';
      when: number;
      positionMs: number;
      isPlaying: boolean;
      playlistItemId: string;
    }
  | { type: 'NextItem' | 'PreviousItem'; playlistItemId: string }
  | { type: 'SetRepeatMode'; mode: RepeatMode }
  | { type: 'SetShuffleMode'; mode: ShuffleMode }
  | { type: 'Ping'; ping: number }
  | { type: 'IgnoreWait'; ignoreWait: boolean };

export type RequestType = GroupRequest['type'];

export interface GroupCommand {
  playlistItemId: string;
  when: number;
  positionMs: number;
  command: CommandType;
  emittedAt: number;
}

export interface QueueSnapshot {
  reason: QueueUpdateReason;
  lastUpdate: number;
  playlist: PlaylistItem[];
  playingIndex: number;
  startPositionMs: number;
  isPlaying: boolean;
  shuffleMode: ShuffleMode;
  repeatMode: RepeatMode;
}

export type PartyProtocol = 1;
export type PartyRelayMode = 'off' | 'users' | 'public';

export interface PartyListing {
  party: string;
  code: string;
  host: string;
  avatar?: string;
  members: number;
  since: number;
}

export type PartyRequest = Exclude<GroupRequest, { type: 'Ping' }>;

export interface PartyResumeState {
  items: QueueItem[];
  index: number;
  positionMs: number;
  playing: boolean;
}

export interface PartyMemberInfo {
  id: string;
  name: string;
  avatar?: string;
  host: boolean;
  away: boolean;
  buffering: boolean;
  offsetMs?: number;
}

export interface PartyLock {
  control: boolean;
  joins: boolean;
}

export interface PartyChat {
  from: string;
  text: string;
  at: number;
}

export interface PartyPreview {
  members: Pick<PartyMemberInfo, 'name' | 'avatar' | 'host' | 'away'>[];
  state: GroupStateType;
  playing: { ref: string; positionMs: number } | null;
  full: boolean;
}

export type PartyErrorCode =
  | 'version'
  | 'invalid'
  | 'not-found'
  | 'exists'
  | 'full'
  | 'locked'
  | 'denied'
  | 'busy'
  | 'rate'
  | 'control';

export type PartyCloseReason = 'ended' | 'removed' | 'idle' | 'left';

export type PartyClientMessage =
  | {
      t: 'create';
      v: number;
      party: string;
      name: string;
      avatar?: string;
      token?: string;
      code?: string;
    }
  | {
      t: 'join';
      v: number;
      party: string;
      name: string;
      avatar?: string;
      seat?: string;
      token?: string;
    }
  | {
      t: 'resume';
      v: number;
      party: string;
      name: string;
      avatar?: string;
      ticket: string;
      state: PartyResumeState;
      token?: string;
      host?: { ticket: string; lock: PartyLock };
    }
  | { t: 'peek'; v: number; party: string; token?: string }
  | { t: 'ping'; t0: number; rtt?: number }
  | { t: 'request'; request: PartyRequest }
  | { t: 'offset'; offsetMs?: number }
  | { t: 'chat'; text: string }
  | { t: 'react'; emoji: string }
  | { t: 'name'; name: string }
  | { t: 'kick'; member: string }
  | { t: 'lock'; control?: boolean; joins?: boolean }
  | { t: 'leave' };

export type PartyServerMessage =
  | {
      t: 'welcome';
      party: string;
      you: string;
      seat: string;
      ticket: string;
      host?: string;
      state: GroupStateType;
      lock: PartyLock;
      members: PartyMemberInfo[];
      chat: PartyChat[];
      now: number;
    }
  | { t: 'preview'; preview: PartyPreview }
  | { t: 'pong'; t0: number; t1: number; t2: number }
  | { t: 'command'; command: GroupCommand }
  | { t: 'queue'; queue: QueueSnapshot; by?: string }
  | { t: 'state'; state: GroupStateType; reason: RequestType; by?: string }
  | {
      t: 'members';
      members: PartyMemberInfo[];
      joined?: string;
      left?: string;
    }
  | { t: 'status'; members: Omit<PartyMemberInfo, 'name' | 'avatar'>[] }
  | { t: 'chat'; message: PartyChat }
  | { t: 'react'; from: string; emoji: string }
  | { t: 'lock'; lock: PartyLock }
  | { t: 'host'; ticket: string }
  | { t: 'error'; code: PartyErrorCode }
  | { t: 'closed'; reason: PartyCloseReason };

export interface AiostreamsSourceExtension {
  name: string;
  description: string;
  addon: string;
  service?: string;
  release?: string;
  cached?: boolean;
  proxied?: boolean;
  resolution?: string;
  quality?: string;
  encode?: string;
  visualTags: string[];
  audioTags: string[];
  audioChannels: string[];
  languages: string[];
  size?: number;
  seeders?: number;
  age?: number;
  releaseGroup?: string;
  indexer?: string;
  mediaInfoQuality?: string;
  filename?: string;
  folderName?: string;
  editions?: string[];
  seMatched?: string;
  rseMatched?: string[];
  regexMatched?: string;
  rankedRegexMatched?: string[];
  seadex?: 'best' | 'alt';
  externalUrl?: string;
  ytId?: string;
  torrent?: { infoHash: string; fileIdx?: number; sources?: string[] };
  usenet?: { nzbUrl: string; servers: string[] };
  type: string;
  bingeGroup?: string;
  id?: string;
  index?: number;
}
