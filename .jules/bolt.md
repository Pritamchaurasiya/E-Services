# Bolt's Journal

## 2024-05-22 - Composite Layers for Children
**Learning:** Animating transform/opacity on child elements without their own layers causes the parent layer to repaint every frame, negating some benefits of hardware acceleration.
**Action:** Apply `will-change: transform, opacity` to animating children to promote them to independent layers and prevent parent invalidation.
