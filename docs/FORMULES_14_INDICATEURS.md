# Formules des 14 indicateurs

## Pondération retrouvée — HISTORIQUE_VALIDÉ

Les pondérations présentes dans le cahier des charges fourni sont : IPC 16, VCR 12, PH 7, IFD 12, IF 5, IR 6, IAD 9, IAH 7, EQU 4, IP 4, IC 2, ISJ 5, IDE 3, IPS 8. La somme est 100.

```text
SG = (16IPC + 12VCR + 7PH + 12IFD + 5IF + 6IR + 9IAD + 7IAH + 4EQU + 4IP + 2IC + 5ISJ + 3IDE + 8IPS) / 100
```

## Formules partiellement retrouvées — HISTORIQUE_INCOMPLET

### IFD — Indice de Forme Dynamique

```text
IFD = Σ(exp(-λ dₖ) × Pₖ) / Σ(exp(-λ dₖ))
```

`λ`, `dₖ`, `Pₖ`, la période, la normalisation et le traitement des absences ne sont pas spécifiés.

### IF — Indice de Fraîcheur

```text
IF = 100 × exp(-(J - J*)² / (2σ²))
```

`J`, `J*`, `σ` et les règles de calibration ne sont pas spécifiés.

### IAD — Indice d'Adaptation à la Distance

```text
IAD = 100 × exp(-(D - D*)² / (2σD²))
```

`D*`, `σD`, la discipline et la fenêtre historique ne sont pas spécifiés.

### ISJ — Indice de Synergie Jockey/Driver

```text
ISJ = (V + a) / (N + a + b)
```

`V`, `N`, `a`, `b`, la période et le niveau de compétition ne sont pas spécifiés.

### IR — Indice de Régularité

```text
Rᵢ = 100 × (1 - (rᵢ - 1) / (nᵢ - 1))
```

La définition de `rᵢ`, `nᵢ`, l'agrégation et le cas `nᵢ = 1` ne sont pas spécifiés.

## Indicateurs sans formule retrouvée — NON_SPÉCIFIÉ

IPC, VCR, PH, IAH, EQU, IP, IC, IDE et IPS ne possèdent pas de formule complète dans la base fournie. Ils doivent rester `ND` dans le moteur historique.

> Statut : ce document distingue les éléments retrouvés dans la version fournie des éléments non spécifiés. Aucune formule manquante n'est inventée.
