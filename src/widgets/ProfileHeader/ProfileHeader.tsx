import { ArrowUpRightIcon } from 'lucide-react';

import { ButtonLink } from '@/components/Button';
import { Container } from '@/components/Container';
import { Text } from '@/components/Text';
import { cn } from '@/utils/cn';
import { formatDate, formatNumber } from '@/utils/format';

import type { ProfileHeaderProps } from './ProfileHeader.types';

import styles from './ProfileHeader.module.css';

export function ProfileHeader({ profile }: ProfileHeaderProps) {
  return (
    <Container as="section" className={styles.profile} aria-label="Профиль GitHub">
      {profile.avatar_url ? (
        <img className={styles.avatar} src={profile.avatar_url} alt="" />
      ) : (
        <span className={cn(styles.avatar, styles.avatarFallback)} aria-hidden="true">
          {profile.login.slice(0, 2).toUpperCase()}
        </span>
      )}
      <div className={styles.identity}>
        <div className={styles.profileTitle}>
          <Text>{profile.name || profile.login}</Text>
        </div>
        <Text variant="muted">
          @{profile.login} · {formatNumber(profile.following)} подписок · На GitHub с {formatDate(profile.created_at)}
        </Text>
        {profile.bio && <Text className={styles.profileBio}>{profile.bio}</Text>}
        {(profile.location || profile.company) && (
          <Text variant="muted">{[profile.location, profile.company].filter(Boolean).join(' · ')}</Text>
        )}
      </div>
      <ButtonLink variant="secondary" href={`https://github.com/${encodeURIComponent(profile.login)}`} target="_blank" rel="noreferrer">
        GitHub <ArrowUpRightIcon size="1em" />
      </ButtonLink>
    </Container>
  );
}
