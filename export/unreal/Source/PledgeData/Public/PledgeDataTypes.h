// PLEDGE data row types for Unreal Engine 5 DataTables.
// One USTRUCT per table in ../../../Data (DT_*.json / DT_*.csv). Property names match the JSON keys exactly, so
// "Import" on a DataTable asset using the matching row struct reads the files as they are.
// Not wired into any game code yet: this is the import contract only. Drop it into a module (e.g. Source/PledgeData),
// add "Engine" and "CoreUObject" to the module's dependencies, build, then create the DataTables from the JSON files.
#pragma once

#include "CoreMinimal.h"
#include "Engine/DataTable.h"
#include "PledgeDataTypes.generated.h"

/** DT_Quests: one row per quest (Name = quest id, e.g. c4party). */
USTRUCT(BlueprintType)
struct FPledgeQuestRow : public FTableRowBase
{
	GENERATED_BODY()
	UPROPERTY(EditAnywhere, BlueprintReadOnly) int32 Chapter = 0;
	UPROPERTY(EditAnywhere, BlueprintReadOnly) FString ChapterName;
	/** "Main" or "Side" */
	UPROPERTY(EditAnywhere, BlueprintReadOnly) FString Type;
	UPROPERTY(EditAnywhere, BlueprintReadOnly) FText Title;
	/** Row name in DT_Characters (or a raw key when the giver is not a named character) */
	UPROPERTY(EditAnywhere, BlueprintReadOnly) FString Giver;
	/** Quest ids that must be finished first */
	UPROPERTY(EditAnywhere, BlueprintReadOnly) TArray<FString> Prereqs;
	UPROPERTY(EditAnywhere, BlueprintReadOnly) int32 StepCount = 0;
	UPROPERTY(EditAnywhere, BlueprintReadOnly) FText Description;
};

/** DT_QuestSteps: Name = <questId>_<index 00..>. Type: go | card | cond | cine | fx | fight. */
USTRUCT(BlueprintType)
struct FPledgeQuestStepRow : public FTableRowBase
{
	GENERATED_BODY()
	UPROPERTY(EditAnywhere, BlueprintReadOnly) FString QuestId;
	UPROPERTY(EditAnywhere, BlueprintReadOnly) int32 Index = 0;
	UPROPERTY(EditAnywhere, BlueprintReadOnly) FString Type;
	/** The objective line shown on the HUD (go / cond steps) */
	UPROPERTY(EditAnywhere, BlueprintReadOnly) FText Objective;
	/** Card steps: title, speaker line and body text, and Danny's reply buttons */
	UPROPERTY(EditAnywhere, BlueprintReadOnly) FText Title;
	UPROPERTY(EditAnywhere, BlueprintReadOnly) FString Speaker;
	UPROPERTY(EditAnywhere, BlueprintReadOnly) FText Text;
	UPROPERTY(EditAnywhere, BlueprintReadOnly) TArray<FString> Choices;
	/** Go steps: target in Unreal units (cm, Z up). Valid when HasLocation. */
	UPROPERTY(EditAnywhere, BlueprintReadOnly) FVector Location = FVector::ZeroVector;
	UPROPERTY(EditAnywhere, BlueprintReadOnly) bool HasLocation = false;
	UPROPERTY(EditAnywhere, BlueprintReadOnly) float RadiusCm = 0.f;
	/** Optional in-game hours window [from, to] (e.g. 17, 23.9) */
	UPROPERTY(EditAnywhere, BlueprintReadOnly) TArray<float> TimeWindow;
	/** Cine steps: row name in DT_Cutscenes (and Data/Cutscenes/<SceneId>.json) */
	UPROPERTY(EditAnywhere, BlueprintReadOnly) FString SceneId;
	/** Fight steps: the enemy list as JSON ([clique, level, name] entries) */
	UPROPERTY(EditAnywhere, BlueprintReadOnly) FString Fight;
	/** The web game's completion / start logic as source text, to be rebuilt as Blueprint or C++ conditions */
	UPROPERTY(EditAnywhere, BlueprintReadOnly) FString Logic;
};

/** DT_Dialogue: every written line. Kind: line | lines | card | cardObj | bubble | subtitle | title | checklist. */
USTRUCT(BlueprintType)
struct FPledgeDialogueRow : public FTableRowBase
{
	GENERATED_BODY()
	UPROPERTY(EditAnywhere, BlueprintReadOnly) FString Kind;
	/** Row name in DT_Characters, Danny, NARRATION, TITLE, CHECKLIST, or empty (see SpeakerRaw) */
	UPROPERTY(EditAnywhere, BlueprintReadOnly) FString SpeakerId;
	UPROPERTY(EditAnywhere, BlueprintReadOnly) FString SpeakerRaw;
	UPROPERTY(EditAnywhere, BlueprintReadOnly) FText Text;
	/** Danny's reply buttons for this line, in order */
	UPROPERTY(EditAnywhere, BlueprintReadOnly) TArray<FString> Replies;
	UPROPERTY(EditAnywhere, BlueprintReadOnly) FString CardTitle;
	UPROPERTY(EditAnywhere, BlueprintReadOnly) FString QuestId;
	UPROPERTY(EditAnywhere, BlueprintReadOnly) int32 StepIndex = -1;
	UPROPERTY(EditAnywhere, BlueprintReadOnly) FString SceneId;
	UPROPERTY(EditAnywhere, BlueprintReadOnly) int32 Order = 0;
	/** file:line (function) in the web game */
	UPROPERTY(EditAnywhere, BlueprintReadOnly) FString Source;
};

/** DT_Cutscenes: index of Data/Cutscenes/*.json (ordered beats: camera shots, waits, moves, lines, sounds). One Level Sequence each. */
USTRUCT(BlueprintType)
struct FPledgeCutsceneRow : public FTableRowBase
{
	GENERATED_BODY()
	UPROPERTY(EditAnywhere, BlueprintReadOnly) FString Function;
	UPROPERTY(EditAnywhere, BlueprintReadOnly) FString QuestId;
	UPROPERTY(EditAnywhere, BlueprintReadOnly) int32 StepIndex = -1;
	UPROPERTY(EditAnywhere, BlueprintReadOnly) int32 BeatCount = 0;
	UPROPERTY(EditAnywhere, BlueprintReadOnly) int32 DialogueLines = 0;
	UPROPERTY(EditAnywhere, BlueprintReadOnly) int32 CameraShots = 0;
	UPROPERTY(EditAnywhere, BlueprintReadOnly) FString Source;
};

/** DT_Characters: named characters and the story cast. */
USTRUCT(BlueprintType)
struct FPledgeCharacterRow : public FTableRowBase
{
	GENERATED_BODY()
	UPROPERTY(EditAnywhere, BlueprintReadOnly) FText DisplayName;
	UPROPERTY(EditAnywhere, BlueprintReadOnly) FText Title;
	/** Row name in DT_Cliques */
	UPROPERTY(EditAnywhere, BlueprintReadOnly) FString Clique;
	UPROPERTY(EditAnywhere, BlueprintReadOnly) int32 Level = 1;
	/** Row name in DT_Interiors, or empty when he lives outside */
	UPROPERTY(EditAnywhere, BlueprintReadOnly) FString HomeInterior;
	UPROPERTY(EditAnywhere, BlueprintReadOnly) FVector HomeLocation = FVector::ZeroVector;
	UPROPERTY(EditAnywhere, BlueprintReadOnly) bool Named = false;
	UPROPERTY(EditAnywhere, BlueprintReadOnly) FString Source;
};

/** DT_Cliques: the social groups (colours are hex strings, #rrggbb). */
USTRUCT(BlueprintType)
struct FPledgeCliqueRow : public FTableRowBase
{
	GENERATED_BODY()
	UPROPERTY(EditAnywhere, BlueprintReadOnly) FText DisplayName;
	UPROPERTY(EditAnywhere, BlueprintReadOnly) FString Color;
	UPROPERTY(EditAnywhere, BlueprintReadOnly) FString ShirtColor;
	UPROPERTY(EditAnywhere, BlueprintReadOnly) FString PantsColor;
	UPROPERTY(EditAnywhere, BlueprintReadOnly) float FemaleShare = 0.5f;
	UPROPERTY(EditAnywhere, BlueprintReadOnly) int32 LevelMin = 1;
	UPROPERTY(EditAnywhere, BlueprintReadOnly) int32 LevelMax = 1;
};

/** DT_CliqueBarks: one-liners each clique says in passing. */
USTRUCT(BlueprintType)
struct FPledgeCliqueBarkRow : public FTableRowBase
{
	GENERATED_BODY()
	UPROPERTY(EditAnywhere, BlueprintReadOnly) FString Clique;
	UPROPERTY(EditAnywhere, BlueprintReadOnly) FText Text;
};

/** DT_AmbientChat: background conversations. Lines alternate speakers when Alternating; {slot} words come from AmbientChatSlots.json. */
USTRUCT(BlueprintType)
struct FPledgeAmbientChatRow : public FTableRowBase
{
	GENERATED_BODY()
	UPROPERTY(EditAnywhere, BlueprintReadOnly) FString Category;
	UPROPERTY(EditAnywhere, BlueprintReadOnly) TArray<FString> Lines;
	UPROPERTY(EditAnywhere, BlueprintReadOnly) bool Alternating = false;
};

/** DT_Interiors: every enterable building (origin = the interior's corner, size in cm). */
USTRUCT(BlueprintType)
struct FPledgeInteriorRow : public FTableRowBase
{
	GENERATED_BODY()
	UPROPERTY(EditAnywhere, BlueprintReadOnly) FText DisplayName;
	UPROPERTY(EditAnywhere, BlueprintReadOnly) FVector Origin = FVector::ZeroVector;
	UPROPERTY(EditAnywhere, BlueprintReadOnly) FVector2D SizeCm = FVector2D::ZeroVector;
	UPROPERTY(EditAnywhere, BlueprintReadOnly) int32 InteractableCount = 0;
};

/** DT_Attacks: Danny's moves (duration s, damage multiplier, reach and knockback in cm). */
USTRUCT(BlueprintType)
struct FPledgeAttackRow : public FTableRowBase
{
	GENERATED_BODY()
	UPROPERTY(EditAnywhere, BlueprintReadOnly) float Duration = 0.f;
	UPROPERTY(EditAnywhere, BlueprintReadOnly) float DamageMul = 1.f;
	UPROPERTY(EditAnywhere, BlueprintReadOnly) float RangeCm = 0.f;
	UPROPERTY(EditAnywhere, BlueprintReadOnly) float PushCm = 0.f;
	UPROPERTY(EditAnywhere, BlueprintReadOnly) bool IsKick = false;
};

/** DT_HitFeel: impact tuning per hit kind (light, heavy, combo, ko, hurt, block, dodge, down). */
USTRUCT(BlueprintType)
struct FPledgeHitFeelRow : public FTableRowBase
{
	GENERATED_BODY()
	/** Seconds of global time dilation ~0 (hit-stop) */
	UPROPERTY(EditAnywhere, BlueprintReadOnly) float HitStop = 0.f;
	/** Camera shake trauma added (0..1, shake = trauma squared) */
	UPROPERTY(EditAnywhere, BlueprintReadOnly) float Trauma = 0.f;
	/** Degrees of FOV punch-in */
	UPROPERTY(EditAnywhere, BlueprintReadOnly) float FovKick = 0.f;
	UPROPERTY(EditAnywhere, BlueprintReadOnly) float SparkSize = 0.f;
	UPROPERTY(EditAnywhere, BlueprintReadOnly) FString SparkColor;
	/** Force feedback: large motor, small motor (0..1), duration ms */
	UPROPERTY(EditAnywhere, BlueprintReadOnly) float RumbleStrong = 0.f;
	UPROPERTY(EditAnywhere, BlueprintReadOnly) float RumbleWeak = 0.f;
	UPROPERTY(EditAnywhere, BlueprintReadOnly) float RumbleMs = 0.f;
};

/** DT_BossMoves: the Sensei's elemental moves. */
USTRUCT(BlueprintType)
struct FPledgeBossMoveRow : public FTableRowBase
{
	GENERATED_BODY()
	UPROPERTY(EditAnywhere, BlueprintReadOnly) FText DisplayName;
	/** FIRE | WATER | AIR | EARTH */
	UPROPERTY(EditAnywhere, BlueprintReadOnly) FString Element;
	UPROPERTY(EditAnywhere, BlueprintReadOnly) bool CloseRange = false;
};
