import { useState } from "react";
import styled from "styled-components";
import { color, font } from "../theme";

/**
 * Click-to-play YouTube plate.
 *
 * Renders a static 16:9 poster with a drafting-sheet play control until the
 * reader clicks, then mounts a privacy-enhanced youtube-nocookie iframe in
 * place. Keeps initial load light, avoids third-party cookies on passive page
 * views, and prerenders cleanly under react-snap.
 */
const VideoPlate = ({ youtubeId, title }) => {
	const [playing, setPlaying] = useState(false);
	const [thumbUrl, setThumbUrl] = useState(
		`https://i.ytimg.com/vi/${youtubeId}/maxresdefault.jpg`
	);

	const handleThumbError = () => {
		if (thumbUrl.includes("maxresdefault.jpg")) {
			setThumbUrl(`https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg`);
		}
	};

	if (playing) {
		return (
			<Frame>
				<Iframe
					src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0`}
					title={title}
					allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
					allowFullScreen
				/>
			</Frame>
		);
	}

	return (
		<PosterButton
			type="button"
			onClick={() => setPlaying(true)}
			aria-label={`Play ${title}`}
		>
			<Thumb
				src={thumbUrl}
				alt={`${title} video thumbnail`}
				loading="lazy"
				onError={handleThumbError}
			/>
			<Scrim aria-hidden="true" />
			<CornerTag aria-hidden="true">YouTube demo</CornerTag>
			<PlayBadge aria-hidden="true">
				<PlayIcon viewBox="0 0 12 14" width="10" height="12">
					<polygon points="0,0 12,7 0,14" fill="currentColor" />
				</PlayIcon>
				<span>Play demo</span>
			</PlayBadge>
		</PosterButton>
	);
};

const Frame = styled.div`
	position: relative;
	width: 100%;
	aspect-ratio: 16 / 9;
	border: 1px solid ${color.rule};
	background: ${color.ink};
	overflow: hidden;
`;

const Iframe = styled.iframe`
	position: absolute;
	inset: 0;
	width: 100%;
	height: 100%;
	border: 0;
	display: block;
`;

const PosterButton = styled.button`
	position: relative;
	display: block;
	width: 100%;
	aspect-ratio: 16 / 9;
	padding: 0;
	border: 1px solid ${color.rule};
	background: ${color.ink};
	overflow: hidden;
	cursor: pointer;

	&:hover,
	&:focus-visible {
		border-color: ${color.ink};
	}

	&:hover span[data-play] {
		background: ${color.signal};
		border-color: ${color.signal};
	}
`;

const Thumb = styled.img`
	width: 100%;
	height: 100%;
	object-fit: cover;
	display: block;
`;

const Scrim = styled.span`
	position: absolute;
	inset: 0;
	background: rgba(22, 25, 27, 0.28);
	transition: background 0.18s ease;

	${PosterButton}:hover & {
		background: rgba(22, 25, 27, 0.42);
	}
`;

const CornerTag = styled.span`
	position: absolute;
	top: 0.7rem;
	left: 0.7rem;
	font-family: ${font.data};
	font-size: 0.58rem;
	letter-spacing: 0.16em;
	text-transform: uppercase;
	color: ${color.vellum};
	background: rgba(22, 25, 27, 0.84);
	border: 1px solid rgba(230, 232, 225, 0.28);
	padding: 0.28rem 0.5rem;
`;

const PlayBadge = styled.span.attrs({ "data-play": "true" })`
	position: absolute;
	top: 50%;
	left: 50%;
	transform: translate(-50%, -50%);
	display: inline-flex;
	align-items: center;
	gap: 0.55rem;
	font-family: ${font.data};
	font-size: 0.68rem;
	font-weight: 500;
	letter-spacing: 0.16em;
	text-transform: uppercase;
	color: ${color.vellum};
	background: rgba(22, 25, 27, 0.88);
	border: 1px solid ${color.vellum};
	padding: 0.6rem 1rem;
	transition: background 0.18s ease, border-color 0.18s ease;
`;

const PlayIcon = styled.svg`
	display: block;
	flex-shrink: 0;
`;

export default VideoPlate;
